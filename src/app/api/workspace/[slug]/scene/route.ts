import { revalidatePath } from "next/cache";
import { after, NextResponse } from "next/server";
import { z } from "zod";

import { getServerSession } from "@/features/auth/server/get-server-session";
import {
  countActiveCanvasElements,
  extractReferencedImageFileIds,
  MAX_SCENE_REQUEST_BYTES,
  PERSIST_BOARD_SCENE_REQUEST_SCHEMA,
  type PersistBoardSceneResponse,
  parseCanvasSceneSettings,
  parsePersistedCanvasElements,
  sanitizePersistedElement,
} from "@/features/canvas/lib/canvas-scene-types";
import { deleteWorkspaceAssetsFromCloudinary } from "@/features/cloudinary/server/workspace-asset-storage";
import {
  BOARD_SLUG_MAX_LENGTH,
  WORKSPACE_ROOT_PATH,
} from "@/features/workspace/lib/constants";
import { prisma } from "@/lib/prisma";

const ROUTE_SLUG_SCHEMA = z
  .string()
  .min(1)
  .max(BOARD_SLUG_MAX_LENGTH)
  .regex(/^[a-z0-9-]+$/);

function jsonResponse(
  body: PersistBoardSceneResponse,
  status: number,
): NextResponse<PersistBoardSceneResponse> {
  return NextResponse.json(body, { status });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const [session, { slug }] = await Promise.all([
    getServerSession(),
    context.params,
  ]);

  if (!session) {
    return jsonResponse(
      { ok: false, code: "UNAUTHORIZED", error: "Session expired." },
      401,
    );
  }

  const parsedSlug = ROUTE_SLUG_SCHEMA.safeParse(slug);
  if (!parsedSlug.success) {
    return jsonResponse(
      { ok: false, code: "NOT_FOUND", error: "Workspace board not found." },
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
    const transactionOutcome = await prisma.$transaction(async (tx) => {
      const authorizedBoard = await tx.workspace.findFirst({
        where: {
          slug: parsedSlug.data,
          deletedAt: null,
          organization: {
            members: {
              some: { userId: session.user.id },
            },
          },
        },
        select: {
          id: true,
          organizationId: true,
          name: true,
          canvasTheme: true,
          workspaceFiles: {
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
            boardName: authorizedBoard.name,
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

      const updatedScene = await tx.scene.upsert({
        where: { workspaceId: authorizedBoard.id },
        create: {
          workspaceId: authorizedBoard.id,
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

      await tx.workspace.update({
        where: { id: authorizedBoard.id },
        data: {
          elementsCount: activeElementsCount,
          canvasTheme: parsedRequest.data.canvasTheme,
          ...(parsedRequest.data.boardName
            ? { name: parsedRequest.data.boardName }
            : {}),
        },
      });

      const prunedFileIds = authorizedBoard.workspaceFiles
        .map((file) => file.fileId)
        .filter((fileId) => !activeReferencedFileIds.has(fileId));

      if (prunedFileIds.length > 0) {
        await tx.workspaceFile.deleteMany({
          where: {
            workspaceId: authorizedBoard.id,
            fileId: { in: prunedFileIds },
          },
        });
      }

      return {
        kind: "saved" as const,
        workspaceId: authorizedBoard.id,
        organizationId: authorizedBoard.organizationId,
        version: updatedScene.version,
        updatedAt: updatedScene.updatedAt.toISOString(),
        prunedFileIds,
      };
    });

    if (transactionOutcome.kind === "not-found") {
      return jsonResponse(
        { ok: false, code: "NOT_FOUND", error: "Workspace board not found." },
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
          await deleteWorkspaceAssetsFromCloudinary({
            organizationId: transactionOutcome.organizationId,
            workspaceId: transactionOutcome.workspaceId,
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
