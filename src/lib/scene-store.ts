import type { Prisma } from "@/generated/client"
import { prisma } from "@/lib/prisma"
import { isUniqueViolation } from "@/lib/prisma-error"
import type { PutScene, SceneResponse } from "@/schemas/schems"

export type WriteResult =
  | { status: "ok"; version: number }
  | { status: "conflict"; version: number }

async function currentVersion(workspaceId: string): Promise<number> {
  const scene = await prisma.scene.findUnique({
    where: { workspaceId },
    select: { version: true },
  })

  return scene?.version ?? 0
}

export async function readScene(workspaceId: string): Promise<SceneResponse> {
  const [scene, files] = await Promise.all([
    prisma.scene.findUnique({
      where: { workspaceId },
      select: {
        version: true,
        elements: true,
        settings: true,
        updatedAt: true,
      },
    }),
    prisma.workspaceFile.findMany({
      where: { workspaceId },
      select: { fileId: true },
    }),
  ])

  const fileIds = files.map((file) => file.fileId)

  if (!scene) {
    return { version: 0, elements: [], settings: {}, updatedAt: null, fileIds }
  }

  return {
    version: scene.version,
    elements: scene.elements as SceneResponse["elements"],
    settings: scene.settings as SceneResponse["settings"],
    updatedAt: scene.updatedAt.toISOString(),
    fileIds,
  }
}

/**
 * Optimistic concurrency: the write only applies if the stored version still
 * equals the version the client based its change on. Otherwise the client
 * must pull, merge and retry. The compare-and-swap happens inside one SQL
 * statement, so two devices can never both win.
 */
export async function writeScene(
  workspaceId: string,
  scene: PutScene
): Promise<WriteResult> {
  const elements = scene.elements as unknown as Prisma.InputJsonValue
  const settings = scene.settings as unknown as Prisma.InputJsonValue

  if (scene.baseVersion === 0) {
    try {
      await prisma.scene.create({
        data: { workspaceId, elements, settings, version: 1 },
      })

      return { status: "ok", version: 1 }
    } catch (error) {
      // Another device saved the first version while this one was in flight.
      if (isUniqueViolation(error)) {
        return {
          status: "conflict",
          version: await currentVersion(workspaceId),
        }
      }

      throw error
    }
  }

  const updated = await prisma.scene.updateMany({
    where: { workspaceId, version: scene.baseVersion },
    data: { elements, settings, version: { increment: 1 } },
  })

  if (updated.count === 1) {
    return { status: "ok", version: scene.baseVersion + 1 }
  }

  return { status: "conflict", version: await currentVersion(workspaceId) }
}
