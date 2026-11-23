import { z } from "zod"

// Shared by the server (to validate what clients send) and the client (to
// validate what the server returns). Keep this file free of server-only code.

// Vercel functions reject request bodies over ~4.5 MB, so stay below that.
export const MAX_SCENE_BYTES = 4 * 1024 * 1024
export const MAX_SCENE_ELEMENTS = 20_000

// Images. Excalidraw's own per-image limit is 4 MiB too.
export const MAX_FILE_BYTES = 4 * 1024 * 1024
export const MAX_FILES_PER_WORKSPACE = 200
export const MAX_WORKSPACE_FILE_BYTES = 100 * 1024 * 1024

export const ALLOWED_FILE_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
  "image/svg+xml",
  "image/bmp",
  "image/avif",
] as const

// Excalidraw ids images by content hash (hex). Anything else is rejected, so
// an id can never be used to reach another storage path.
const FILE_ID_PATTERN = /^[A-Za-z0-9_-]{8,64}$/

export const fileIdSchema = z.string().regex(FILE_ID_PATTERN)

// Elements are only checked for the fields we rely on; Excalidraw restores and
// normalizes the rest itself when it loads the scene.
export const elementSchema = z.looseObject({
  id: z.string(),
  type: z.string(),
  version: z.number(),
  isDeleted: z.boolean(),
})

// Per-workspace look that should be the same on every device. Pan and zoom are
// per-device and are never synced.
export const sceneSettingsSchema = z.object({
  viewBackgroundColor: z.string().max(64).optional(),
  gridModeEnabled: z.boolean().optional(),
})

export const putSceneSchema = z.object({
  /** The server version this change was based on. 0 = nothing saved yet. */
  baseVersion: z.number().int().min(0),
  elements: z.array(elementSchema).max(MAX_SCENE_ELEMENTS),
  settings: sceneSettingsSchema,
})

export const sceneResponseSchema = z.object({
  /** 0 means the workspace has no saved scene on the server yet. */
  version: z.number().int().min(0),
  elements: z.array(elementSchema),
  settings: sceneSettingsSchema,
  updatedAt: z.string().nullable(),
  /** Ids of the images already stored on the server for this workspace. */
  fileIds: z.array(z.string()),
})

export type PutScene = z.infer<typeof putSceneSchema>
export type SceneResponse = z.infer<typeof sceneResponseSchema>
