import { z } from "zod"

import {
  type PutScene,
  type SceneResponse,
  sceneResponseSchema,
} from "@/schemas/schems"

type Failure = "unauthorized" | "not-found" | "too-large" | "network" | "error"

export type PullResult =
  | { status: "ok"; scene: SceneResponse }
  | { status: Exclude<Failure, "too-large"> }

export type PushResult =
  | { status: "ok"; version: number }
  | { status: "conflict"; version: number }
  | { status: Failure }

const versionSchema = z.object({ version: z.number().int().min(0) })

const sceneUrl = (slug: string) =>
  `/api/workspaces/${encodeURIComponent(slug)}/scene`

function failureFor(httpStatus: number): Exclude<Failure, "network"> {
  if (httpStatus === 401) {
    return "unauthorized"
  }

  if (httpStatus === 404) {
    return "not-found"
  }

  if (httpStatus === 413) {
    return "too-large"
  }

  return "error"
}

export async function pullScene(slug: string): Promise<PullResult> {
  try {
    const response = await fetch(sceneUrl(slug), { cache: "no-store" })

    if (!response.ok) {
      const failure = failureFor(response.status)
      return { status: failure === "too-large" ? "error" : failure }
    }

    const parsed = sceneResponseSchema.safeParse(await response.json())

    return parsed.success
      ? { status: "ok", scene: parsed.data }
      : { status: "error" }
  } catch {
    return { status: "network" }
  }
}

export async function pushScene(
  slug: string,
  body: PutScene
): Promise<PushResult> {
  try {
    const response = await fetch(sceneUrl(slug), {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    })

    if (response.ok || response.status === 409) {
      const parsed = versionSchema.safeParse(await response.json())

      if (!parsed.success) {
        return { status: "error" }
      }

      return {
        status: response.ok ? "ok" : "conflict",
        version: parsed.data.version,
      }
    }

    return { status: failureFor(response.status) }
  } catch {
    return { status: "network" }
  }
}

export type PushFileResult =
  // "rejected" is permanent (too large, unsupported type, storage quota):
  // retrying would never help, so the caller skips that image.
  | { status: "ok" }
  | { status: "rejected" }
  | { status: Exclude<Failure, "too-large"> }

const fileUrl = (slug: string, fileId: string) =>
  `/api/workspaces/${encodeURIComponent(slug)}/files/${encodeURIComponent(fileId)}`

export async function pushFile(
  slug: string,
  fileId: string,
  blob: Blob
): Promise<PushFileResult> {
  try {
    const response = await fetch(fileUrl(slug, fileId), {
      method: "PUT",
      headers: { "content-type": blob.type },
      body: blob,
    })

    if (response.ok) {
      return { status: "ok" }
    }

    const failure = failureFor(response.status)

    // 413 (too large / quota) and 415 (unsupported type) are permanent.
    if (failure === "too-large" || response.status === 415) {
      return { status: "rejected" }
    }

    return { status: failure }
  } catch {
    return { status: "network" }
  }
}

/** The image bytes, or null if it could not be fetched. */
export async function pullFile(
  slug: string,
  fileId: string
): Promise<Blob | null> {
  try {
    const response = await fetch(fileUrl(slug, fileId))

    return response.ok ? await response.blob() : null
  } catch {
    return null
  }
}
