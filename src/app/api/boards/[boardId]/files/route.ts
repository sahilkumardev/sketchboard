import { NextResponse } from "next/server";
import { z } from "zod";

import { getServerSession } from "@/auth/lib/server-session";
import {
  BOARD_FILE_ID_SCHEMA,
  isAllowedBoardFileMimeType,
  MAX_BOARD_FILE_BYTES,
  MAX_FILES_PER_BOARD,
  type UploadBoardFileResponse,
} from "@/cloudinary/lib/constants";
import { uploadBoardAssetToCloudinary } from "@/cloudinary/server/board-asset-storage";
import { database } from "@/lib/database";

const BOARD_ID_PARAM_SCHEMA = z
  .string()
  .min(1)
  .max(128)
  .regex(/^[a-zA-Z0-9_-]+$/);

function jsonResponse(
  body: UploadBoardFileResponse,
  status: number,
): NextResponse<UploadBoardFileResponse> {
  return NextResponse.json(body, { status });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ boardId: string }> },
) {
  const [session, { boardId }] = await Promise.all([
    getServerSession(),
    context.params,
  ]);

  if (!session) {
    return jsonResponse(
      { ok: false, code: "UNAUTHORIZED", error: "Session expired." },
      401,
    );
  }

  const parsedBoardId = BOARD_ID_PARAM_SCHEMA.safeParse(boardId);
  if (!parsedBoardId.success) {
    return jsonResponse(
      { ok: false, code: "NOT_FOUND", error: "Board not found." },
      404,
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_FILE",
        error: "Invalid multipart form payload.",
      },
      400,
    );
  }

  const parsedFileId = BOARD_FILE_ID_SCHEMA.safeParse(formData.get("fileId"));
  const uploadedEntry = formData.get("file");

  if (!parsedFileId.success || !(uploadedEntry instanceof File)) {
    return jsonResponse(
      { ok: false, code: "INVALID_FILE", error: "Missing or invalid file." },
      400,
    );
  }

  const normalizedMimeType = uploadedEntry.type.split(";")[0]?.trim() ?? "";
  if (!isAllowedBoardFileMimeType(normalizedMimeType)) {
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_FILE",
        error: "Unsupported image format.",
      },
      415,
    );
  }

  if (uploadedEntry.size <= 0 || uploadedEntry.size > MAX_BOARD_FILE_BYTES) {
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_FILE",
        error: "File must be under 5 MB.",
      },
      413,
    );
  }

  const authorizedBoard = await database.board.findFirst({
    where: {
      id: parsedBoardId.data,
      trashedAt: null,
      organization: {
        members: {
          some: { userId: session.user.id },
        },
      },
    },
    select: {
      id: true,
      organizationId: true,
      _count: {
        select: { boardFiles: true },
      },
      boardFiles: {
        where: { fileId: parsedFileId.data },
        select: { fileId: true },
        take: 1,
      },
    },
  });

  if (!authorizedBoard) {
    return jsonResponse(
      { ok: false, code: "NOT_FOUND", error: "Board not found." },
      404,
    );
  }

  const alreadyExists = authorizedBoard.boardFiles.length > 0;
  if (
    !alreadyExists &&
    authorizedBoard._count.boardFiles >= MAX_FILES_PER_BOARD
  ) {
    return jsonResponse(
      {
        ok: false,
        code: "QUOTA_EXCEEDED",
        error: `Board image limit reached (${MAX_FILES_PER_BOARD}).`,
      },
      422,
    );
  }

  try {
    const fileBuffer = Buffer.from(await uploadedEntry.arrayBuffer());

    await uploadBoardAssetToCloudinary({
      organizationId: authorizedBoard.organizationId,
      boardId: authorizedBoard.id,
      fileId: parsedFileId.data,
      buffer: fileBuffer,
    });

    await database.boardFile.upsert({
      where: {
        boardId_fileId: {
          boardId: authorizedBoard.id,
          fileId: parsedFileId.data,
        },
      },
      create: {
        boardId: authorizedBoard.id,
        fileId: parsedFileId.data,
        mimeType: normalizedMimeType,
        size: fileBuffer.byteLength,
      },
      update: {
        mimeType: normalizedMimeType,
        size: fileBuffer.byteLength,
      },
    });

    return jsonResponse(
      {
        ok: true,
        fileId: parsedFileId.data,
        mimeType: normalizedMimeType,
        size: fileBuffer.byteLength,
      },
      200,
    );
  } catch (error: unknown) {
    console.error("[cloudinary] board file upload failed", error);
    return jsonResponse(
      {
        ok: false,
        code: "UPLOAD_FAILED",
        error: "Could not upload image to Cloudinary.",
      },
      500,
    );
  }
}
