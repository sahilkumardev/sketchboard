import "server-only";

import { cache } from "react";

import type { AuthSession } from "@/auth/lib/auth";
import { getServerSession } from "@/auth/lib/server-session";
import type {
  BoardEditorData,
  BoardItem,
  OrganizationBoardsData,
} from "@/boards/lib/board-types";
import type { Board } from "@/generated/client";
import { database } from "@/lib/database";

type BoardRecord = Board & {
  createdBy: {
    name: string;
  } | null;
};

export function serializeBoard(record: BoardRecord): BoardItem {
  return {
    id: record.id,
    title: record.title,
    organizationId: record.organizationId,
    createdById: record.createdById,
    createdByName: record.createdBy?.name ?? null,
    canvasTheme: record.canvasTheme,
    sketchPreset: record.sketchPreset,
    elementsCount: record.elementsCount,
    lastAccessedAt: record.lastAccessedAt.toISOString(),
    trashedAt: record.trashedAt ? record.trashedAt.toISOString() : null,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };
}

export type AuthorizedOrganizationResult =
  | { status: "unauthenticated" }
  | { status: "no-organization"; session: AuthSession }
  | { status: "forbidden"; session: AuthSession }
  | {
      status: "ok";
      session: AuthSession;
      organizationId: string;
      role: string;
    };

export async function authorizeOrganizationMembership(
  requestedOrganizationId?: string | null,
): Promise<AuthorizedOrganizationResult> {
  const session = await getServerSession();
  if (!session) {
    return { status: "unauthenticated" };
  }

  const targetOrganizationId =
    requestedOrganizationId?.trim() || session.session.activeOrganizationId;

  if (!targetOrganizationId) {
    return { status: "no-organization", session };
  }

  const membership = await database.member.findFirst({
    where: {
      organizationId: targetOrganizationId,
      userId: session.user.id,
    },
    select: {
      role: true,
    },
  });

  if (!membership) {
    return { status: "forbidden", session };
  }

  return {
    status: "ok",
    session,
    organizationId: targetOrganizationId,
    role: membership.role,
  };
}

export async function findAuthorizedBoardForUser(
  userId: string,
  boardId: string,
): Promise<BoardRecord | null> {
  const cleanId = boardId.trim();
  if (!cleanId) {
    return null;
  }

  const board = await database.board.findUnique({
    where: { id: cleanId },
    include: {
      createdBy: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!board) {
    return null;
  }

  const membership = await database.member.findFirst({
    where: {
      organizationId: board.organizationId,
      userId,
    },
    select: {
      id: true,
    },
  });

  if (!membership) {
    return null;
  }

  return board;
}

export const getAuthorizedBoardForCanvas = cache(
  async (userId: string, boardId: string): Promise<BoardEditorData | null> => {
    const cleanId = boardId.trim();
    if (!cleanId) {
      return null;
    }

    const board = await database.board.findUnique({
      where: { id: cleanId },
      include: {
        organization: {
          select: {
            name: true,
          },
        },
        boardFiles: {
          select: {
            fileId: true,
          },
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

    if (!board) {
      return null;
    }

    const membership = await database.member.findFirst({
      where: {
        organizationId: board.organizationId,
        userId,
      },
      select: {
        id: true,
      },
    });

    if (!membership) {
      return null;
    }

    return {
      id: board.id,
      title: board.title,
      organizationId: board.organizationId,
      organizationName: board.organization.name,
      canvasTheme: board.canvasTheme,
      sketchPreset: board.sketchPreset,
      elementsCount: board.elementsCount,
      trashedAt: board.trashedAt ? board.trashedAt.toISOString() : null,
      updatedAt: board.updatedAt.toISOString(),
      cloudFileIds: board.boardFiles.map((file) => file.fileId),
      scene: {
        elements: board.scene?.elements ?? [],
        settings: board.scene?.settings ?? {},
        version: board.scene?.version ?? 1,
        updatedAt: (board.scene?.updatedAt ?? board.updatedAt).toISOString(),
      },
    };
  },
);

export const getOrganizationBoards = cache(
  async (
    userId: string,
    organizationId: string | null | undefined,
  ): Promise<OrganizationBoardsData> => {
    const cleanOrgId = organizationId?.trim();
    if (!cleanOrgId) {
      return {
        organizationId: null,
        activeBoards: [],
        trashedBoards: [],
      };
    }

    const membership = await database.member.findFirst({
      where: {
        organizationId: cleanOrgId,
        userId,
      },
      select: {
        id: true,
      },
    });

    if (!membership) {
      return {
        organizationId: null,
        activeBoards: [],
        trashedBoards: [],
      };
    }

    const rows = await database.board.findMany({
      where: {
        organizationId: cleanOrgId,
      },
      include: {
        createdBy: {
          select: {
            name: true,
          },
        },
      },
      orderBy: [{ lastAccessedAt: "desc" }, { updatedAt: "desc" }],
    });

    const activeBoards: BoardItem[] = [];
    const trashedBoards: BoardItem[] = [];

    for (const row of rows) {
      const item = serializeBoard(row);
      if (row.trashedAt) {
        trashedBoards.push(item);
      } else {
        activeBoards.push(item);
      }
    }

    trashedBoards.sort(
      (a, b) => Date.parse(b.trashedAt ?? "") - Date.parse(a.trashedAt ?? ""),
    );

    return {
      organizationId: cleanOrgId,
      activeBoards,
      trashedBoards,
    };
  },
);
