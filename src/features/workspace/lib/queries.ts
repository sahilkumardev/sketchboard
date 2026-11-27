import "server-only";

import { randomUUID } from "node:crypto";

import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { z } from "zod";

import { getServerSession } from "@/features/auth/server/get-server-session";
import {
  BOARD_SLUG_MAX_LENGTH,
  buildWorkspaceBoardHref,
} from "@/features/workspace/lib/constants";
import type {
  AuthorizedWorkspaceBoard,
  WorkspaceBoardSummary,
  WorkspaceDashboardData,
} from "@/features/workspace/lib/types";
import { prisma } from "@/lib/prisma";
import { extractNameInitials, generateOrganizationSlug } from "@/lib/slugify";

const WORKSPACE_BOARD_SUMMARY_SELECT = {
  id: true,
  slug: true,
  name: true,
  canvasTheme: true,
  sketchPreset: true,
  elementsCount: true,
  deletedAt: true,
  updatedAt: true,
} as const;

const BOARD_SLUG_SCHEMA = z
  .string()
  .min(1)
  .max(BOARD_SLUG_MAX_LENGTH)
  .regex(/^[a-z0-9-]+$/);

export function resolveActiveOrganizationMembership<
  T extends { organizationId: string },
>(
  memberships: readonly T[],
  preferredOrganizationId: string | null | undefined,
): T | undefined {
  return (
    memberships.find(
      (membership) => membership.organizationId === preferredOrganizationId,
    ) ?? memberships[0]
  );
}

const getUserOrganizationMemberships = cache(async (userId: string) =>
  prisma.member.findMany({
    where: { userId },
    orderBy: { createdAt: "asc" },
    select: {
      organizationId: true,
      role: true,
      organization: {
        select: {
          id: true,
          name: true,
          _count: { select: { members: true } },
        },
      },
    },
  }),
);

async function ensureUserHasDefaultOrganization(user: {
  id: string;
  name: string;
}) {
  const firstName = user.name.trim().split(/\s+/)[0] || "Personal";
  const organizationId = randomUUID();

  await prisma.organization.create({
    data: {
      id: organizationId,
      name: `${firstName}'s Workspace`,
      slug: generateOrganizationSlug(user.name, user.id),
      createdAt: new Date(),
      members: {
        create: {
          id: randomUUID(),
          userId: user.id,
          role: "owner",
          createdAt: new Date(),
        },
      },
    },
  });

  return prisma.member.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "asc" },
    select: {
      organizationId: true,
      role: true,
      organization: {
        select: {
          id: true,
          name: true,
          _count: { select: { members: true } },
        },
      },
    },
  });
}

async function fetchOrganizationBoards(
  organizationId: string,
): Promise<WorkspaceBoardSummary[]> {
  const boards = await prisma.workspace.findMany({
    where: { organizationId },
    orderBy: { updatedAt: "desc" },
    select: WORKSPACE_BOARD_SUMMARY_SELECT,
  });

  return boards.map((board) => ({
    ...board,
    deletedAt: board.deletedAt?.toISOString() ?? null,
    updatedAt: board.updatedAt.toISOString(),
  }));
}

export async function getWorkspaceDashboardData(): Promise<WorkspaceDashboardData> {
  const session = await getServerSession();
  if (!session) {
    redirect("/auth?callbackURL=%2Fworkspace");
  }

  const preferredOrganizationId = session.session.activeOrganizationId;

  const [initialMemberships, speculativeBoards] = await Promise.all([
    getUserOrganizationMemberships(session.user.id),
    preferredOrganizationId
      ? fetchOrganizationBoards(preferredOrganizationId)
      : Promise.resolve<WorkspaceBoardSummary[] | null>(null),
  ]);

  const memberships =
    initialMemberships.length > 0
      ? initialMemberships
      : await ensureUserHasDefaultOrganization(session.user);

  const activeMembership = resolveActiveOrganizationMembership(
    memberships,
    preferredOrganizationId,
  );
  if (!activeMembership) {
    notFound();
  }

  const canReuseSpeculativeBoards =
    speculativeBoards !== null &&
    activeMembership.organizationId === preferredOrganizationId;

  const boards = canReuseSpeculativeBoards
    ? speculativeBoards
    : await fetchOrganizationBoards(activeMembership.organizationId);

  return {
    user: {
      name: session.user.name,
      initials: extractNameInitials(session.user.name),
      roleLabel:
        activeMembership.role === "owner" ? "Workspace Owner" : "Member",
    },
    activeOrganizationId: activeMembership.organizationId,
    organizations: memberships.map(({ organization }) => ({
      id: organization.id,
      name: organization.name,
      initials: extractNameInitials(organization.name),
      memberCount: organization._count.members,
    })),
    boards,
  };
}

export const getAuthorizedWorkspaceBoardBySlug = cache(
  async (rawBoardSlug: string): Promise<AuthorizedWorkspaceBoard> => {
    const parsedSlug = BOARD_SLUG_SCHEMA.safeParse(rawBoardSlug);
    if (!parsedSlug.success) {
      notFound();
    }

    const session = await getServerSession();
    if (!session) {
      const returnPath = encodeURIComponent(
        buildWorkspaceBoardHref(parsedSlug.data),
      );
      redirect(`/auth?callbackURL=${returnPath}`);
    }

    const authorizedBoard = await prisma.workspace.findFirst({
      where: {
        slug: parsedSlug.data,
        organization: {
          members: {
            some: { userId: session.user.id },
          },
        },
      },
      select: {
        id: true,
        slug: true,
        name: true,
        organizationId: true,
        canvasTheme: true,
        sketchPreset: true,
        elementsCount: true,
        deletedAt: true,
        updatedAt: true,
        organization: {
          select: {
            name: true,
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

    if (!authorizedBoard) {
      notFound();
    }

    const boardUpdatedAtIso = authorizedBoard.updatedAt.toISOString();

    return {
      id: authorizedBoard.id,
      slug: authorizedBoard.slug,
      name: authorizedBoard.name,
      organizationId: authorizedBoard.organizationId,
      organizationName: authorizedBoard.organization.name,
      canvasTheme: authorizedBoard.canvasTheme,
      sketchPreset: authorizedBoard.sketchPreset,
      elementsCount: authorizedBoard.elementsCount,
      deletedAt: authorizedBoard.deletedAt?.toISOString() ?? null,
      updatedAt: boardUpdatedAtIso,
      scene: authorizedBoard.scene
        ? {
            elements: authorizedBoard.scene.elements,
            settings: authorizedBoard.scene.settings,
            version: authorizedBoard.scene.version,
            updatedAt: authorizedBoard.scene.updatedAt.toISOString(),
          }
        : {
            elements: [],
            settings: { theme: authorizedBoard.canvasTheme },
            version: 1,
            updatedAt: boardUpdatedAtIso,
          },
    };
  },
);
