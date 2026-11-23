import { prisma } from "@/lib/prisma"
import { slugify } from "@/schemas/workspace-schema"

/**
 * Returns the id of the user's personal organization, creating it the first
 * time it is needed. v1 has exactly one organization per user, so "first
 * membership" is the personal one.
 *
 * Created directly with Prisma (not auth.api.createOrganization) so this file
 * never has to import `auth`, which avoids a circular import.
 */
export async function ensurePersonalOrganization(
  userId: string
): Promise<string> {
  const existing = await prisma.member.findFirst({
    where: { userId },
    orderBy: { createdAt: "asc" },
    select: { organizationId: true },
  })

  if (existing) {
    return existing.organizationId
  }

  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    select: { name: true },
  })

  const organizationId = crypto.randomUUID()
  const now = new Date()

  await prisma.$transaction([
    prisma.organization.create({
      data: {
        id: organizationId,
        name: `${user.name}'s space`,
        slug: `${slugify(user.name) || "space"}-${organizationId.slice(0, 8)}`,
        createdAt: now,
      },
    }),
    prisma.member.create({
      data: {
        id: crypto.randomUUID(),
        organizationId,
        userId,
        role: "owner",
        createdAt: now,
      },
    }),
  ])

  return organizationId
}
