import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types"

import { pullFile, pushFile } from "./sync-client"

type AddFilesInput = Parameters<ExcalidrawImperativeAPI["addFiles"]>[0]

const DOWNLOAD_CONCURRENCY = 4

interface ImageLike {
  type: string
  isDeleted: boolean
  fileId?: string | null
}

export type UploadResult =
  | { status: "ok" }
  | {
      status: "failed"
      reason: "unauthorized" | "not-found" | "network" | "error"
    }

/** Ids of the images that live (non-deleted) image elements point to. */
function referencedFileIds(elements: readonly ImageLike[]): Set<string> {
  const ids = new Set<string>()

  for (const element of elements) {
    if (element.type === "image" && !element.isDeleted && element.fileId) {
      ids.add(element.fileId)
    }
  }

  return ids
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

/**
 * Upload images this device has and the server does not. Runs before the scene
 * is pushed, so other devices never receive an image element whose image is
 * missing. A temporary failure aborts the cycle (it is retried later); an image
 * the server permanently refuses is remembered in `rejected` and skipped.
 */
export async function uploadMissingFiles(
  api: ExcalidrawImperativeAPI,
  slug: string,
  serverFileIds: readonly string[],
  rejected: Set<string>
): Promise<UploadResult> {
  const files = api.getFiles()
  const onServer = new Set(serverFileIds)

  for (const id of referencedFileIds(api.getSceneElementsIncludingDeleted())) {
    const file = files[id]

    if (!file || onServer.has(id) || rejected.has(id)) {
      continue
    }

    // A data: URL can be fetched like any other URL to get its bytes back.
    const blob = await (await fetch(file.dataURL)).blob()
    const result = await pushFile(slug, id, blob)

    if (result.status === "rejected") {
      rejected.add(id)
    } else if (result.status !== "ok") {
      return { status: "failed", reason: result.status }
    }
  }

  return { status: "ok" }
}

/**
 * Download images the canvas needs but this device does not have yet, and hand
 * them to Excalidraw. The drawing saver then caches them in IndexedDB.
 * Failures are skipped: the next sync cycle tries again.
 */
export async function downloadMissingFiles(
  api: ExcalidrawImperativeAPI,
  slug: string,
  serverFileIds: readonly string[]
): Promise<void> {
  const local = api.getFiles()
  const onServer = new Set(serverFileIds)

  const wanted = [
    ...referencedFileIds(api.getSceneElementsIncludingDeleted()),
  ].filter((id) => onServer.has(id) && !local[id])

  const loaded: unknown[] = []

  for (let start = 0; start < wanted.length; start += DOWNLOAD_CONCURRENCY) {
    const batch = wanted.slice(start, start + DOWNLOAD_CONCURRENCY)

    const results = await Promise.all(
      batch.map(async (id) => {
        try {
          const blob = await pullFile(slug, id)

          return blob
            ? {
                id,
                mimeType: blob.type,
                dataURL: await blobToDataUrl(blob),
                created: Date.now(),
              }
            : null
        } catch {
          return null
        }
      })
    )

    for (const result of results) {
      if (result) {
        loaded.push(result)
      }
    }
  }

  if (loaded.length > 0) {
    api.addFiles(loaded as unknown as AddFilesInput)
  }
}
