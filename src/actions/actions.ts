"use server"

import { revalidatePath } from "next/cache"

import { deleteWorkspaceFiles } from "@/lib/file-store"
import { getServerSession as getSession } from "@/lib/get-server-session"
import { ensurePersonalOrganization } from "@/lib/personal-organization"
import { prisma } from "@/lib/prisma"
import { isUniqueViolation } from "@/lib/prisma-error"
import {
  type ActionResult,
  canManageRole,
  createWorkspaceSchema,
  deleteWorkspaceSchema,
  MAX_WORKSPACES_PER_ORGANIZATION,
  slugify,
  workspaceSlugSchema,
} from "@/schemas/workspace-schema"

// Server actions are public HTTP endpoints: each one re-checks the session and
// validates its input, whatever the UI does.

export async function createWorkspace(
  input: unknown
): Promise<ActionResult<{ slug: string }>> {
  const session = await getSession()

  if (!session) {
    return { ok: false, error: "Sign in to create a workspace." }
  }

  const parsed = createWorkspaceSchema.safeParse(input)

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Enter a valid name.",
    }
  }

  const { name } = parsed.data
  const slug = slugify(name)

  if (!workspaceSlugSchema.safeParse(slug).success) {
    return {
      ok: false,
      error: "Use at least 3 letters or numbers (a-z, 0-9) in the name.",
    }
  }

  const organizationId = await ensurePersonalOrganization(session.user.id)

  const count = await prisma.workspace.count({ where: { organizationId } })

  if (count >= MAX_WORKSPACES_PER_ORGANIZATION) {
    return {
      ok: false,
      error: `You can have up to ${MAX_WORKSPACES_PER_ORGANIZATION} workspaces.`,
    }
  }

  try {
    await prisma.workspace.create({ data: { name, slug, organizationId } })
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { ok: false, error: "That name is taken. Try another one." }
    }

    throw error
  }

  revalidatePath("/", "layout")

  return { ok: true, slug }
}

export async function deleteWorkspace(input: unknown): Promise<ActionResult> {
  const session = await getSession()

  if (!session) {
    return { ok: false, error: "Sign in to manage workspaces." }
  }

  const parsed = deleteWorkspaceSchema.safeParse(input)

  if (!parsed.success) {
    return { ok: false, error: "Workspace not found." }
  }

  const workspace = await prisma.workspace.findUnique({
    where: { id: parsed.data.workspaceId },
    select: { id: true, organizationId: true },
  })

  const member = workspace
    ? await prisma.member.findFirst({
        where: {
          userId: session.user.id,
          organizationId: workspace.organizationId,
        },
        select: { role: true },
      })
    : null

  // Missing and not-a-member get the same answer, so ids cannot be probed.
  if (!(workspace && member)) {
    return { ok: false, error: "Workspace not found." }
  }

  if (!canManageRole(member.role)) {
    return {
      ok: false,
      error: "You do not have permission to delete this workspace.",
    }
  }

  // Storage objects are not removed by the database cascade, so delete them
  // first. If this fails the workspace is kept and the user can retry.
  try {
    await deleteWorkspaceFiles(workspace.id)
  } catch (error) {
    console.error("[sketchspace] Could not delete workspace files", error)
    return {
      ok: false,
      error: "Could not delete the workspace images. Please try again.",
    }
  }

  await prisma.workspace.delete({ where: { id: workspace.id } })

  revalidatePath("/", "layout")

  return { ok: true }
}
