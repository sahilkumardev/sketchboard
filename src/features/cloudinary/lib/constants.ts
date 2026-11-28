import { z } from "zod"

export const MAX_WORKSPACE_FILE_BYTES = 5 * 1024 * 1024
export const MAX_FILES_PER_WORKSPACE_BOARD = 50
export const MAX_CONCURRENT_FILE_UPLOADS = 3

export const ALLOWED_WORKSPACE_FILE_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
  "image/svg+xml",
] as const

export type AllowedWorkspaceFileMimeType =
  (typeof ALLOWED_WORKSPACE_FILE_MIME_TYPES)[number]

export const WORKSPACE_FILE_MIME_SCHEMA = z.enum(
  ALLOWED_WORKSPACE_FILE_MIME_TYPES
)

export const WORKSPACE_FILE_ID_SCHEMA = z
  .string()
  .min(8)
  .max(128)
  .regex(/^[a-zA-Z0-9_-]+$/)

export interface CachedWorkspaceFile {
  id: string
  mimeType: AllowedWorkspaceFileMimeType
  dataURL: string
  created: number
}

export type UploadWorkspaceFileResponse =
  | {
      ok: true
      fileId: string
      mimeType: AllowedWorkspaceFileMimeType
      size: number
    }
  | {
      ok: false
      code:
        | "UNAUTHORIZED"
        | "NOT_FOUND"
        | "INVALID_FILE"
        | "QUOTA_EXCEEDED"
        | "UPLOAD_FAILED"
      error: string
    }

export function isAllowedWorkspaceFileMimeType(
  mimeType: string
): mimeType is AllowedWorkspaceFileMimeType {
  return WORKSPACE_FILE_MIME_SCHEMA.safeParse(mimeType).success
}

export function convertDataUrlToBlob(
  dataUrl: string,
  fallbackMimeType: AllowedWorkspaceFileMimeType
): Blob | null {
  const commaIndex = dataUrl.indexOf(",")
  if (commaIndex === -1) {
    return null
  }

  const metadataPart = dataUrl.slice(0, commaIndex)
  const payloadPart = dataUrl.slice(commaIndex + 1)
  const mimeMatch = /^data:([^;]+);base64$/i.exec(metadataPart)

  if (!mimeMatch) {
    return null
  }

  const parsedMime = mimeMatch[1]
  const resolvedMime =
    parsedMime && isAllowedWorkspaceFileMimeType(parsedMime)
      ? parsedMime
      : fallbackMimeType

  try {
    const binaryString = atob(payloadPart)
    const bytes = new Uint8Array(binaryString.length)
    for (let index = 0; index < binaryString.length; index += 1) {
      bytes[index] = binaryString.charCodeAt(index)
    }
    return new Blob([bytes], { type: resolvedMime })
  } catch {
    return null
  }
}

export function convertBlobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result)
      } else {
        reject(new Error("Could not convert file blob to data URL."))
      }
    }
    reader.onerror = () => {
      reject(reader.error ?? new Error("FileReader failed."))
    }
    reader.readAsDataURL(blob)
  })
}
