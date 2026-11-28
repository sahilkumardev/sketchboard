import "server-only"

import { randomInt, randomUUID } from "node:crypto"

import { Prisma } from "@/generated/client"
import { prisma } from "@/lib/prisma"
import { generateOrganizationSlug } from "@/lib/slugify"

const MAX_ORGANIZATION_SLUG_ATTEMPTS = 5

function buildPersonalWorkspaceName(userDisplayName: string): string {
  const firstName = userDisplayName.trim().split(/\s+/)[0] || "Personal"
  return `${firstName}'s Workspace`
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  )
}

export async function createPersonalOrganization(user: {
  id: string
  name: string
}): Promise<void> {
  const baseSlug = generateOrganizationSlug(user.name)
  const workspaceName = buildPersonalWorkspaceName(user.name)

  for (
    let attempt = 0;
    attempt < MAX_ORGANIZATION_SLUG_ATTEMPTS;
    attempt += 1
  ) {
    const candidateSlug =
      attempt === 0 ? baseSlug : `${baseSlug}-${randomInt(1000, 10000)}`

    try {
      await prisma.organization.create({
        data: {
          id: randomUUID(),
          name: workspaceName,
          slug: candidateSlug,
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
      })
      return
    } catch (error: unknown) {
      if (
        isUniqueConstraintError(error) &&
        attempt < MAX_ORGANIZATION_SLUG_ATTEMPTS - 1
      ) {
        continue
      }
      throw error
    }
  }
}
