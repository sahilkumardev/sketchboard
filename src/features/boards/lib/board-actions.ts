"use server";

import { refresh, revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";

import { getServerSession } from "@/auth/lib/server-session";
import {
  type BoardActionResult,
  normalizeBoardTitle,
  validateBoardTitle,
} from "@/features/boards/lib/board-types";
import {
  authorizeOrganizationMembership,
  findAuthorizedBoardForUser,
  serializeBoard,
} from "@/features/boards/lib/boards-server";
import type { Board } from "@/generated/client";
import { database } from "@/lib/database";

const ORGANIZATION_WORKSPACE_PATH = "/organization";

type AuthorizedBoard = Board & {
  createdBy: {
    name: string;
  } | null;
};

function revalidateWorkspace() {
  revalidatePath(ORGANIZATION_WORKSPACE_PATH);
  refresh();
}

async function runAuthorizedBoardAction(
  boardId: string,
  unauthenticatedError: string,
  action: (board: AuthorizedBoard) => Promise<BoardActionResult>,
): Promise<BoardActionResult> {
  try {
    const session = await getServerSession();
    if (!session) {
      return { ok: false, error: unauthenticatedError };
    }

    const board = await findAuthorizedBoardForUser(
      session.user.id,
      boardId ?? "",
    );
    if (!board) {
      return { ok: false, error: "Board could not be found." };
    }

    return await action(board);
  } catch (error) {
    unstable_rethrow(error);
    return {
      ok: false,
      error: "Could not update board right now. Please try again.",
    };
  }
}

export async function createBoardAction(input: {
  title: string;
  organizationId?: string | null;
}): Promise<BoardActionResult> {
  const titleError = validateBoardTitle(input?.title ?? "");
  if (titleError) {
    return { ok: false, error: titleError };
  }

  try {
    const authResult = await authorizeOrganizationMembership(
      input?.organizationId,
    );
    if (authResult.status === "unauthenticated") {
      return { ok: false, error: "Sign in to create a board." };
    }
    if (authResult.status === "no-organization") {
      return {
        ok: false,
        error: "Select or create an organization before creating a board.",
      };
    }
    if (authResult.status === "forbidden") {
      return {
        ok: false,
        error: "You do not have access to this organization.",
      };
    }

    const title = normalizeBoardTitle(input.title);
    const now = new Date();

    const created = await database.board.create({
      data: {
        title,
        organizationId: authResult.organizationId,
        createdById: authResult.session.user.id,
        lastAccessedAt: now,
      },
      include: {
        createdBy: {
          select: {
            name: true,
          },
        },
      },
    });

    revalidateWorkspace();

    return {
      ok: true,
      boardId: created.id,
      board: serializeBoard(created),
      message: `Created "${created.title}".`,
    };
  } catch (error) {
    unstable_rethrow(error);
    return {
      ok: false,
      error: "Could not create board right now. Please try again.",
    };
  }
}

export async function touchBoardAccessAction(input: {
  boardId: string;
}): Promise<BoardActionResult> {
  return runAuthorizedBoardAction(
    input?.boardId ?? "",
    "Sign in to access boards.",
    async (board) => {
      if (board.trashedAt) {
        return {
          ok: false,
          error: "Restore this board from trash before opening it.",
        };
      }

      const updated = await database.board.update({
        where: { id: board.id },
        data: { lastAccessedAt: new Date() },
        include: {
          createdBy: {
            select: {
              name: true,
            },
          },
        },
      });

      revalidateWorkspace();

      return {
        ok: true,
        boardId: updated.id,
        board: serializeBoard(updated),
        message: `Opened "${updated.title}".`,
      };
    },
  );
}

export async function renameBoardAction(input: {
  boardId: string;
  title: string;
}): Promise<BoardActionResult> {
  const titleError = validateBoardTitle(input?.title ?? "");
  if (titleError) {
    return { ok: false, error: titleError };
  }

  return runAuthorizedBoardAction(
    input?.boardId ?? "",
    "Sign in to rename boards.",
    async (board) => {
      const title = normalizeBoardTitle(input.title);
      if (title === board.title) {
        return {
          ok: true,
          boardId: board.id,
          board: serializeBoard(board),
          message: `Kept "${board.title}".`,
        };
      }

      const updated = await database.board.update({
        where: { id: board.id },
        data: { title },
        include: {
          createdBy: {
            select: {
              name: true,
            },
          },
        },
      });

      revalidateWorkspace();

      return {
        ok: true,
        boardId: updated.id,
        board: serializeBoard(updated),
        message: `Renamed board to "${updated.title}".`,
      };
    },
  );
}

export async function trashBoardAction(input: {
  boardId: string;
}): Promise<BoardActionResult> {
  return runAuthorizedBoardAction(
    input?.boardId ?? "",
    "Sign in to update boards.",
    async (board) => {
      if (board.trashedAt) {
        return {
          ok: true,
          boardId: board.id,
          board: serializeBoard(board),
          message: `"${board.title}" is already in trash.`,
        };
      }

      const updated = await database.board.update({
        where: { id: board.id },
        data: { trashedAt: new Date() },
        include: {
          createdBy: {
            select: {
              name: true,
            },
          },
        },
      });

      revalidateWorkspace();

      return {
        ok: true,
        boardId: updated.id,
        board: serializeBoard(updated),
        message: `Moved "${updated.title}" to trash.`,
      };
    },
  );
}

export async function restoreBoardAction(input: {
  boardId: string;
}): Promise<BoardActionResult> {
  return runAuthorizedBoardAction(
    input?.boardId ?? "",
    "Sign in to restore boards.",
    async (board) => {
      if (!board.trashedAt) {
        return {
          ok: true,
          boardId: board.id,
          board: serializeBoard(board),
          message: `"${board.title}" is already active.`,
        };
      }

      const updated = await database.board.update({
        where: { id: board.id },
        data: {
          trashedAt: null,
          lastAccessedAt: new Date(),
        },
        include: {
          createdBy: {
            select: {
              name: true,
            },
          },
        },
      });

      revalidateWorkspace();

      return {
        ok: true,
        boardId: updated.id,
        board: serializeBoard(updated),
        message: `Restored "${updated.title}".`,
      };
    },
  );
}

export async function deleteBoardAction(input: {
  boardId: string;
}): Promise<BoardActionResult> {
  return runAuthorizedBoardAction(
    input?.boardId ?? "",
    "Sign in to delete boards.",
    async (board) => {
      if (!board.trashedAt) {
        return {
          ok: false,
          error: "Move the board to trash before deleting it permanently.",
        };
      }

      await database.board.delete({
        where: { id: board.id },
      });

      revalidateWorkspace();

      return {
        ok: true,
        boardId: board.id,
        message: `Deleted "${board.title}" permanently.`,
      };
    },
  );
}
