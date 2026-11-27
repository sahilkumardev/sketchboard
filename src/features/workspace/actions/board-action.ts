"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { getServerSession } from "@/features/auth/server/get-server-session";
import {
  ACTIVE_BOARD_LIMIT,
  BOARD_NAME_MAX_LENGTH,
  DEFAULT_BOARD_NAME,
  WORKSPACE_PATH,
} from "@/features/workspace/lib/constants";
import { pickActiveMembership } from "@/features/workspace/lib/queries";
import type {
  ActionResult,
  BoardRef,
  CreateBoardInput,
} from "@/features/workspace/lib/types";
import { CanvasTheme, SketchPreset } from "@/generated/client";
import {
  assertFeatureEnabled,
  FeatureDisabledError,
} from "@/lib/feature-flags";
import { prisma } from "@/lib/prisma";
import { makeBoardSlug } from "@/lib/slugify";

const createBoardSchema = z.object({
  name: z
    .string()
    .trim()
    .max(BOARD_NAME_MAX_LENGTH)
    .optional()
    .transform((value) => value || DEFAULT_BOARD_NAME),
  canvasTheme: z.enum(CanvasTheme).default(CanvasTheme.DOT),
  sketchPreset: z.enum(SketchPreset).default(SketchPreset.BLANK),
});

const boardIdSchema = z.string().min(1).max(128);

const BOARD_REF_SELECT = { id: true, slug: true, name: true } as const;

class BoardActionError extends Error {}

async function runBoardAction<T>(
  handler: () => Promise<T>,
): Promise<ActionResult<T>> {
  try {
    return { ok: true, data: await handler() };
  } catch (error) {
    if (error instanceof BoardActionError) {
      return { ok: false, error: error.message };
    }
    if (error instanceof FeatureDisabledError) {
      return { ok: false, error: "This feature isn't available yet." };
    }
    if (error instanceof z.ZodError) {
      return { ok: false, error: "Those board details look invalid." };
    }

    console.error("[workspace] board action failed", error);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}

async function requireBoardContext() {
  const session = await getServerSession();
  if (!session) {
    throw new BoardActionError("Your session expired. Please sign in again.");
  }

  const memberships = await prisma.member.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "asc" },
    select: { organizationId: true },
  });

  const active = pickActiveMembership(
    memberships,
    session.session.activeOrganizationId,
  );
  if (!active) {
    throw new BoardActionError("No active workspace found.");
  }

  return { userId: session.user.id, organizationId: active.organizationId };
}

async function assertBoardQuota(organizationId: string) {
  const activeBoards = await prisma.workspace.count({
    where: { organizationId, deletedAt: null },
  });

  if (activeBoards >= ACTIVE_BOARD_LIMIT) {
    throw new BoardActionError(
      `Board limit reached (${ACTIVE_BOARD_LIMIT}). Move a board to trash to free a slot.`,
    );
  }
}

export async function createBoardAction(
  input: CreateBoardInput,
): Promise<ActionResult<BoardRef>> {
  return runBoardAction(async () => {
    const { userId, organizationId } = await requireBoardContext();
    const parsed = createBoardSchema.parse(input);
    await assertBoardQuota(organizationId);

    const board = await prisma.workspace.create({
      data: {
        name: parsed.name,
        slug: makeBoardSlug(parsed.name),
        organizationId,
        createdById: userId,
        canvasTheme: parsed.canvasTheme,
        sketchPreset: parsed.sketchPreset,
        scene: {
          create: {
            elements: [],
            settings: { theme: parsed.canvasTheme },
            version: 1,
          },
        },
      },
      select: BOARD_REF_SELECT,
    });

    revalidatePath(WORKSPACE_PATH);
    return board;
  });
}

export async function duplicateBoardAction(
  boardId: string,
): Promise<ActionResult<BoardRef>> {
  return runBoardAction(async () => {
    const { userId, organizationId } = await requireBoardContext();
    const id = boardIdSchema.parse(boardId);

    const source = await prisma.workspace.findFirst({
      where: { id, organizationId, deletedAt: null },
      include: { scene: true },
    });
    if (!source) {
      throw new BoardActionError("Board not found.");
    }

    await assertBoardQuota(organizationId);

    const duplicate = await prisma.workspace.create({
      data: {
        name: `${source.name} (Copy)`.slice(0, BOARD_NAME_MAX_LENGTH),
        slug: makeBoardSlug(`${source.name}-copy`),
        organizationId,
        createdById: userId,
        canvasTheme: source.canvasTheme,
        sketchPreset: source.sketchPreset,
        elementsCount: source.elementsCount,
        scene: {
          create: {
            elements: source.scene?.elements ?? [],
            settings: source.scene?.settings ?? {},
            version: 1,
          },
        },
      },
      select: BOARD_REF_SELECT,
    });

    revalidatePath(WORKSPACE_PATH);
    return duplicate;
  });
}

export async function toggleBoardTrashAction(
  boardId: string,
): Promise<ActionResult<{ isTrashed: boolean }>> {
  return runBoardAction(async () => {
    assertFeatureEnabled("trashBoards");
    const { organizationId } = await requireBoardContext();
    const id = boardIdSchema.parse(boardId);

    const board = await prisma.workspace.findFirst({
      where: { id, organizationId },
      select: { id: true, deletedAt: true },
    });
    if (!board) {
      throw new BoardActionError("Board not found.");
    }

    const isRestoring = board.deletedAt !== null;
    if (isRestoring) {
      await assertBoardQuota(organizationId);
    }

    await prisma.workspace.update({
      where: { id: board.id },
      data: { deletedAt: isRestoring ? null : new Date() },
    });

    revalidatePath(WORKSPACE_PATH);
    return { isTrashed: !isRestoring };
  });
}

export async function deleteBoardPermanentlyAction(
  boardId: string,
): Promise<ActionResult> {
  return runBoardAction(async () => {
    assertFeatureEnabled("trashBoards");
    const { organizationId } = await requireBoardContext();
    const id = boardIdSchema.parse(boardId);

    const { count } = await prisma.workspace.deleteMany({
      where: { id, organizationId, deletedAt: { not: null } },
    });
    if (count === 0) {
      throw new BoardActionError("Board not found in trash.");
    }

    revalidatePath(WORKSPACE_PATH);
  });
}
