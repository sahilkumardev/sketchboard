import { cache } from "react"

import { getServerSession } from "@/lib/get-server-session"
import { prisma } from "@/lib/prisma"
import {
  canManageRole,
  type WorkspaceSummary,
  workspaceSlugSchema,
} from "@/schemas/workspace-schema"

export type WorkspaceAccess =
  | { status: "signed-out" }
  // The workspace does not exist OR the user is not a member. Both look the
  // same on purpose, so names cannot be probed.
  | { status: "unavailable" }
  | { status: "ok"; workspace: WorkspaceSummary }

/**
 * The single place that decides who may open /w/<slug>. Every page and API
 * route that touches a workspace must go through this (or the same
 * membership check), never through UI state.
 */
export const getWorkspaceAccess = cache(
  async (slug: string): Promise<WorkspaceAccess> => {
    const session = await getServerSession()

    if (!session) {
      return { status: "signed-out" }
    }

    if (!workspaceSlugSchema.safeParse(slug).success) {
      return { status: "unavailable" }
    }

    const workspace = await prisma.workspace.findUnique({
      where: { slug },
      select: { id: true, slug: true, name: true, organizationId: true },
    })

    if (!workspace) {
      return { status: "unavailable" }
    }

    const member = await prisma.member.findFirst({
      where: {
        userId: session.user?.id,
        organizationId: workspace.organizationId,
      },
      select: { role: true },
    })

    if (!member) {
      return { status: "unavailable" }
    }

    return {
      status: "ok",
      workspace: {
        id: workspace.id,
        slug: workspace.slug,
        name: workspace.name,
        canManage: canManageRole(member.role),
      },
    }
  }
)

/** Workspaces the signed-in user belongs to, or null when signed out. */
export const listUserWorkspaces = cache(
  async (): Promise<WorkspaceSummary[] | null> => {
    const session = await getServerSession()

    if (!session) {
      return null
    }

    const memberships = await prisma.member.findMany({
      where: { userId: session.user?.id },
      select: { organizationId: true, role: true },
    })

    if (memberships.length === 0) {
      return []
    }

    const roleByOrganization = new Map(
      memberships.map((member) => [member.organizationId, member.role])
    )

    const workspaces = await prisma.workspace.findMany({
      where: { organizationId: { in: [...roleByOrganization.keys()] } },
      orderBy: { createdAt: "asc" },
      select: { id: true, slug: true, name: true, organizationId: true },
    })

    return workspaces.map(({ organizationId, ...workspace }) => ({
      ...workspace,
      canManage: canManageRole(roleByOrganization.get(organizationId)),
    }))
  }
)
