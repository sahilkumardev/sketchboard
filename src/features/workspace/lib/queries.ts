import "server-only";

import { redirect } from "next/navigation";

import { getServerSession } from "@/features/auth/server/get-server-session";
import type { WorkspaceDashboardData } from "@/features/workspace/lib/types";
import { prisma } from "@/lib/prisma";

export function pickActiveMembership<T extends { organizationId: string }>(
  memberships: readonly T[],
  activeOrganizationId: string | null | undefined,
): T | undefined {
  return (
    memberships.find(
      (membership) => membership.organizationId === activeOrganizationId,
    ) ?? memberships[0]
  );
}

function getInitials(name: string): string {
  const [first = "", second = ""] = name.trim().split(/\s+/);
  return second
    ? `${first[0] ?? ""}${second[0] ?? ""}`.toUpperCase()
    : first.slice(0, 2).toUpperCase();
}

export async function getWorkspaceDashboardData(): Promise<WorkspaceDashboardData> {
  const session = await getServerSession();

  if (!session) {
    redirect("/auth");
  }

  const memberships = await prisma.member.findMany({
    where: { userId: session.user.id },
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

  const activeMembership = pickActiveMembership(
    memberships,
    session.session.activeOrganizationId,
  );
  if (!activeMembership) {
    redirect("/auth");
  }

  const boards = await prisma.workspace.findMany({
    where: { organizationId: activeMembership.organizationId },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      slug: true,
      name: true,
      canvasTheme: true,
      sketchPreset: true,
      elementsCount: true,
      deletedAt: true,
      updatedAt: true,
    },
  });

  return {
    user: {
      name: session.user.name,
      initials: getInitials(session.user.name),
      roleLabel:
        activeMembership.role === "owner" ? "Workspace Owner" : "Member",
    },
    activeOrganization: {
      id: activeMembership.organization.id,
      name: activeMembership.organization.name,
      memberCount: activeMembership.organization._count.members,
    },
    organizations: memberships.map(({ organization }) => ({
      id: organization.id,
      name: organization.name,
      memberCount: organization._count.members,
    })),
    boards: boards.map((board) => ({
      ...board,
      deletedAt: board.deletedAt?.toISOString() ?? null,
      updatedAt: board.updatedAt.toISOString(),
    })),
  };
}
