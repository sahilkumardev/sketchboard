import { NextResponse } from "next/server";
import { z } from "zod";

import { getServerSession } from "@/auth/lib/server-session";
import { BOARD_FILE_ID_SCHEMA } from "@/cloudinary/lib/constants";
import { downloadBoardAssetFromCloudinary } from "@/cloudinary/server/board-asset-storage";
import { database } from "@/lib/database";

const BOARD_ID_PARAM_SCHEMA = z
  .string()
  .min(1)
  .max(128)
  .regex(/^[a-zA-Z0-9_-]+$/);

export async function GET(
  _request: Request,
  context: { params: Promise<{ boardId: string; fileId: string }> },
) {
  const [session, { boardId, fileId }] = await Promise.all([
    getServerSession(),
    context.params,
  ]);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsedBoardId = BOARD_ID_PARAM_SCHEMA.safeParse(boardId);
  const parsedFileId = BOARD_FILE_ID_SCHEMA.safeParse(fileId);
  if (!parsedBoardId.success || !parsedFileId.success) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const authorizedBoard = await database.board.findFirst({
    where: {
      id: parsedBoardId.data,
      organization: {
        members: {
          some: { userId: session.user.id },
        },
      },
    },
    select: {
      id: true,
      organizationId: true,
      boardFiles: {
        where: { fileId: parsedFileId.data },
        select: {
          fileId: true,
          mimeType: true,
        },
        take: 1,
      },
    },
  });

  const fileRecord = authorizedBoard?.boardFiles[0];
  if (!authorizedBoard || !fileRecord) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const fileBytes = await downloadBoardAssetFromCloudinary({
      organizationId: authorizedBoard.organizationId,
      boardId: authorizedBoard.id,
      fileId: fileRecord.fileId,
    });

    if (!fileBytes) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return new Response(fileBytes, {
      status: 200,
      headers: {
        "Content-Type": fileRecord.mimeType,
        "Cache-Control": "private, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "sandbox",
      },
    });
  } catch (error: unknown) {
    console.error("[cloudinary] board file download failed", error);
    return NextResponse.json(
      { error: "Could not load board image." },
      { status: 502 },
    );
  }
}
