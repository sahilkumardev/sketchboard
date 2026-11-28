"use server";

import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { z } from "zod";

import { getServerSession } from "@/features/auth/server/get-server-session";
import { deleteWorkspaceAssetsFromCloudinary } from "@/features/cloudinary/server/workspace-asset-storage";
import {
  ACTIVE_BOARD_LIMIT,
  BOARD_NAME_MAX_LENGTH,
  DEFAULT_BOARD_NAME,
  WORKSPACE_ROOT_PATH,
} from "@/features/workspace/lib/constants";
import { resolveActiveOrganizationMembership } from "@/features/workspace/lib/queries";
import type {
  BoardReference,
  CreateBoardInput,
  ServerActionResult,
} from "@/features/workspace/lib/types";
import { CanvasTheme, Prisma, SketchPreset } from "@/generated/client";
import {
  assertFeatureEnabled,
  FeatureDisabledError,
} from "@/lib/feature-flags";
import { prisma } from "@/lib/prisma";
import { generateNumericBoardSlug } from "@/lib/slugify";

const CREATE_BOARD_INPUT_SCHEMA = z.object({
  name: z
    .string()
    .trim()
    .max(BOARD_NAME_MAX_LENGTH)
    .optional()
    .transform((rawName) => rawName || DEFAULT_BOARD_NAME),
  canvasTheme: z
    .enum([CanvasTheme.DOT, CanvasTheme.GRID, CanvasTheme.PLAIN])
    .default(CanvasTheme.DOT),
  sketchPreset: z.enum(SketchPreset).default(SketchPreset.BLANK),
});

const BOARD_ID_SCHEMA = z.string().min(1).max(128);
const BOARD_REFERENCE_SELECT = { id: true, slug: true, name: true } as const;
const MAX_SLUG_GENERATION_ATTEMPTS = 3;

class WorkspaceBoardActionError extends Error {}

async function executeAuthorizedBoardAction<T>(
  operation: () => Promise<T>,
): Promise<ServerActionResult<T>> {
  try {
    return { ok: true, data: await operation() };
  } catch (error: unknown) {
    if (error instanceof WorkspaceBoardActionError) {
      return { ok: false, error: error.message };
    }
    if (error instanceof FeatureDisabledError) {
      return { ok: false, error: "This feature is not available yet." };
    }
    if (error instanceof z.ZodError) {
      return { ok: false, error: "Those board details are invalid." };
    }

    console.error("[workspace] board action failed", error);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}

async function requireAuthenticatedOrganizationContext() {
  const session = await getServerSession();
  if (!session) {
    throw new WorkspaceBoardActionError(
      "Your session expired. Please sign in again.",
    );
  }

  const memberships = await prisma.member.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "asc" },
    select: { organizationId: true },
  });

  const activeMembership = resolveActiveOrganizationMembership(
    memberships,
    session.session.activeOrganizationId,
  );
  if (!activeMembership) {
    throw new WorkspaceBoardActionError("No active workspace found.");
  }

  return {
    userId: session.user.id,
    organizationId: activeMembership.organizationId,
  };
}

async function assertOrganizationWithinActiveBoardLimit(
  transactionClient: Prisma.TransactionClient,
  organizationId: string,
): Promise<void> {
  const activeBoardCount = await transactionClient.workspace.count({
    where: { organizationId, deletedAt: null },
  });

  if (activeBoardCount >= ACTIVE_BOARD_LIMIT) {
    throw new WorkspaceBoardActionError(
      `Board limit reached (${ACTIVE_BOARD_LIMIT}). Move a board to trash to free a slot.`,
    );
  }
}

function isUniqueConstraintViolation(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  );
}

export async function createWorkspaceBoardAction(
  input: CreateBoardInput = {},
): Promise<ServerActionResult<BoardReference>> {
  return executeAuthorizedBoardAction(async () => {
    const { userId, organizationId } =
      await requireAuthenticatedOrganizationContext();
    const validatedInput = CREATE_BOARD_INPUT_SCHEMA.parse(input);

    for (
      let attempt = 1;
      attempt <= MAX_SLUG_GENERATION_ATTEMPTS;
      attempt += 1
    ) {
      try {
        const createdBoard = await prisma.$transaction(async (tx) => {
          await assertOrganizationWithinActiveBoardLimit(tx, organizationId);

          return tx.workspace.create({
            data: {
              name: validatedInput.name,
              slug: generateNumericBoardSlug(),
              organizationId,
              createdById: userId,
              canvasTheme: validatedInput.canvasTheme,
              sketchPreset: validatedInput.sketchPreset,
              scene: {
                create: {
                  elements: [],
                  settings: {
                    theme: validatedInput.canvasTheme,
                    boardMode: "LIGHT",
                  },
                  version: 1,
                },
              },
            },
            select: BOARD_REFERENCE_SELECT,
          });
        });

        revalidatePath(WORKSPACE_ROOT_PATH);
        return createdBoard;
      } catch (error: unknown) {
        if (
          isUniqueConstraintViolation(error) &&
          attempt < MAX_SLUG_GENERATION_ATTEMPTS
        ) {
          continue;
        }
        throw error;
      }
    }

    throw new WorkspaceBoardActionError(
      "Could not allocate a unique board URL. Please retry.",
    );
  });
}

export async function moveBoardToTrashOrRestoreAction(
  boardId: string,
): Promise<ServerActionResult<{ isTrashed: boolean }>> {
  return executeAuthorizedBoardAction(async () => {
    assertFeatureEnabled("trashBoards");
    const { organizationId } = await requireAuthenticatedOrganizationContext();
    const validatedBoardId = BOARD_ID_SCHEMA.parse(boardId);

    const updatedState = await prisma.$transaction(async (tx) => {
      const targetBoard = await tx.workspace.findFirst({
        where: { id: validatedBoardId, organizationId },
        select: { id: true, deletedAt: true },
      });

      if (!targetBoard) {
        throw new WorkspaceBoardActionError("Board not found.");
      }

      const isRestoringFromTrash = targetBoard.deletedAt !== null;
      if (isRestoringFromTrash) {
        await assertOrganizationWithinActiveBoardLimit(tx, organizationId);
      }

      const updateResult = await tx.workspace.updateMany({
        where: {
          id: targetBoard.id,
          organizationId,
          deletedAt: targetBoard.deletedAt,
        },
        data: {
          deletedAt: isRestoringFromTrash ? null : new Date(),
        },
      });

      if (updateResult.count === 0) {
        throw new WorkspaceBoardActionError(
          "Board state changed concurrently. Refresh and try again.",
        );
      }

      return { isTrashed: !isRestoringFromTrash };
    });

    revalidatePath(WORKSPACE_ROOT_PATH);
    return updatedState;
  });
}

export async function permanentlyDeleteTrashedBoardAction(
  boardId: string,
): Promise<ServerActionResult> {
  return executeAuthorizedBoardAction(async () => {
    assertFeatureEnabled("trashBoards");
    const { organizationId } = await requireAuthenticatedOrganizationContext();
    const validatedBoardId = BOARD_ID_SCHEMA.parse(boardId);

    const trashedBoard = await prisma.workspace.findFirst({
      where: {
        id: validatedBoardId,
        organizationId,
        deletedAt: { not: null },
      },
      select: {
        id: true,
        workspaceFiles: {
          select: { fileId: true },
        },
      },
    });

    if (!trashedBoard) {
      throw new WorkspaceBoardActionError("Board not found in trash.");
    }

    const deletionResult = await prisma.workspace.deleteMany({
      where: {
        id: trashedBoard.id,
        organizationId,
        deletedAt: { not: null },
      },
    });

    if (deletionResult.count === 0) {
      throw new WorkspaceBoardActionError("Board not found in trash.");
    }

    const fileIdsToPurge = trashedBoard.workspaceFiles.map(
      (file) => file.fileId,
    );
    if (fileIdsToPurge.length > 0) {
      after(async () => {
        try {
          await deleteWorkspaceAssetsFromCloudinary({
            organizationId,
            workspaceId: trashedBoard.id,
            fileIds: fileIdsToPurge,
            removeEmptyFolder: true,
          });
        } catch (error: unknown) {
          console.error(
            "[cloudinary] failed to purge deleted board assets",
            error,
          );
        }
      });
    }

    revalidatePath(WORKSPACE_ROOT_PATH);
    return undefined;
  });
}
