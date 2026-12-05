import { revalidatePath } from "next/cache";
import { after, NextResponse } from "next/server";
import { z } from "zod";

import { getServerSession } from "@/auth/lib/server-session";
import { WORKSPACE_ROOT_PATH } from "@/boards/lib/board-types";
import {
  countActiveCanvasElements,
  extractReferencedImageFileIds,
  MAX_SCENE_REQUEST_BYTES,
  PERSIST_BOARD_SCENE_REQUEST_SCHEMA,
  type PersistBoardSceneResponse,
  parseCanvasSceneSettings,
  parsePersistedCanvasElements,
  sanitizePersistedElement,
} from "@/boards/lib/canvas-scene-types";
import { deleteBoardAssetsFromCloudinary } from "@/cloudinary/server/board-asset-storage";
import { database } from "@/lib/database";

const BOARD_ID_PARAM_SCHEMA = z
  .string()
  .min(1)
  .max(128)
  .regex(/^[a-zA-Z0-9_-]+$/);

function jsonResponse(
  body: PersistBoardSceneResponse,
  status: number,
): NextResponse<PersistBoardSceneResponse> {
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

  const contentLengthHeader = request.headers.get("content-length");
  if (
    contentLengthHeader !== null &&
    Number(contentLengthHeader) > MAX_SCENE_REQUEST_BYTES
  ) {
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_PAYLOAD",
        error: "Scene payload exceeds maximum size.",
      },
      413,
    );
  }

  let rawBodyText: string;
  try {
    rawBodyText = await request.text();
  } catch {
    return jsonResponse(
      { ok: false, code: "INVALID_PAYLOAD", error: "Could not read body." },
      400,
    );
  }

  if (Buffer.byteLength(rawBodyText, "utf8") > MAX_SCENE_REQUEST_BYTES) {
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_PAYLOAD",
        error: "Scene payload exceeds maximum size.",
      },
      413,
    );
  }

  let rawJsonBody: unknown;
  try {
    rawJsonBody = JSON.parse(rawBodyText);
  } catch {
    return jsonResponse(
      { ok: false, code: "INVALID_PAYLOAD", error: "Malformed JSON payload." },
      400,
    );
  }

  const parsedRequest =
    PERSIST_BOARD_SCENE_REQUEST_SCHEMA.safeParse(rawJsonBody);
  if (!parsedRequest.success) {
    return jsonResponse(
      { ok: false, code: "INVALID_PAYLOAD", error: "Invalid scene payload." },
      400,
    );
  }

  const sanitizedElements = parsedRequest.data.elements.map(
    sanitizePersistedElement,
  );
  const activeElementsCount = countActiveCanvasElements(sanitizedElements);
  const activeReferencedFileIds = new Set(
    extractReferencedImageFileIds(sanitizedElements),
  );

  try {
    const transactionOutcome = await database.$transaction(async (tx) => {
      const authorizedBoard = await tx.board.findFirst({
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
          title: true,
          canvasTheme: true,
          boardFiles: {
            select: { fileId: true },
          },
          scene: {
            select: {
              elements: true,
              settings: true,
              version: true,
              updatedAt: true,
            },
          },
        },
      });

      if (!authorizedBoard) {
        return { kind: "not-found" as const };
      }

      const existingVersion = authorizedBoard.scene?.version ?? 1;
      const hasVersionMismatch =
        !parsedRequest.data.forceOverwrite &&
        existingVersion !== parsedRequest.data.baseVersion;

      if (hasVersionMismatch && authorizedBoard.scene) {
        const parsedServerSettings = parseCanvasSceneSettings(
          authorizedBoard.scene.settings,
          authorizedBoard.canvasTheme,
        );

        return {
          kind: "conflict" as const,
          serverScene: {
            boardTitle: authorizedBoard.title,
            canvasTheme: parsedServerSettings.theme,
            boardMode: parsedServerSettings.boardMode,
            elements: parsePersistedCanvasElements(
              authorizedBoard.scene.elements,
            ),
            settings: parsedServerSettings,
            version: authorizedBoard.scene.version,
            updatedAt: authorizedBoard.scene.updatedAt.toISOString(),
          },
        };
      }

      const nextVersion = existingVersion + 1;

      const updatedScene = await tx.boardScene.upsert({
        where: { boardId: authorizedBoard.id },
        create: {
          boardId: authorizedBoard.id,
          elements: sanitizedElements,
          settings: parsedRequest.data.settings,
          version: nextVersion,
        },
        update: {
          elements: sanitizedElements,
          settings: parsedRequest.data.settings,
          version: nextVersion,
        },
        select: {
          version: true,
          updatedAt: true,
        },
      });

      await tx.board.update({
        where: { id: authorizedBoard.id },
        data: {
          elementsCount: activeElementsCount,
          canvasTheme: parsedRequest.data.canvasTheme,
          lastAccessedAt: new Date(),
          ...(parsedRequest.data.boardTitle
            ? { title: parsedRequest.data.boardTitle }
            : {}),
        },
      });

      const prunedFileIds = authorizedBoard.boardFiles
        .map((file) => file.fileId)
        .filter((fileId) => !activeReferencedFileIds.has(fileId));

      if (prunedFileIds.length > 0) {
        await tx.boardFile.deleteMany({
          where: {
            boardId: authorizedBoard.id,
            fileId: { in: prunedFileIds },
          },
        });
      }

      return {
        kind: "saved" as const,
        boardId: authorizedBoard.id,
        organizationId: authorizedBoard.organizationId,
        version: updatedScene.version,
        updatedAt: updatedScene.updatedAt.toISOString(),
        prunedFileIds,
      };
    });

    if (transactionOutcome.kind === "not-found") {
      return jsonResponse(
        { ok: false, code: "NOT_FOUND", error: "Board not found." },
        404,
      );
    }

    if (transactionOutcome.kind === "conflict") {
      return jsonResponse(
        {
          ok: false,
          code: "VERSION_CONFLICT",
          serverScene: transactionOutcome.serverScene,
        },
        409,
      );
    }

    if (transactionOutcome.prunedFileIds.length > 0) {
      after(async () => {
        try {
          await deleteBoardAssetsFromCloudinary({
            organizationId: transactionOutcome.organizationId,
            boardId: transactionOutcome.boardId,
            fileIds: transactionOutcome.prunedFileIds,
            removeEmptyFolder: false,
          });
        } catch (error: unknown) {
          console.error(
            "[cloudinary] failed to prune removed board assets",
            error,
          );
        }
      });
    }

    revalidatePath(WORKSPACE_ROOT_PATH);

    return jsonResponse(
      {
        ok: true,
        version: transactionOutcome.version,
        updatedAt: transactionOutcome.updatedAt,
        elementsCount: activeElementsCount,
        prunedFileIds: transactionOutcome.prunedFileIds,
      },
      200,
    );
  } catch (error: unknown) {
    console.error("[canvas] scene sync failed", error);
    return jsonResponse(
      {
        ok: false,
        code: "INTERNAL_ERROR",
        error: "Could not save board scene.",
      },
      500,
    );
  }
}
