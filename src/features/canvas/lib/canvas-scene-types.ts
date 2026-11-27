import { z } from "zod"

import { BOARD_NAME_MAX_LENGTH } from "@/features/workspace/lib/constants"
import type { CanvasTheme, Prisma } from "@/generated/client"

export const LOCAL_SAVE_DEBOUNCE_MS = 400
export const CLOUD_IDLE_SYNC_DEBOUNCE_MS = 30_000
export const MAX_SCENE_REQUEST_BYTES = 4 * 1024 * 1024
export const KEEPALIVE_SAFE_PAYLOAD_BYTES = 60 * 1024

export type BoardSyncStatus =
  | "hydrating"
  | "synced"
  | "saved-local"
  | "syncing"
  | "offline"
  | "conflict"
  | "error"

export type CanvasSceneSettings = {
  theme: CanvasTheme
  viewBackgroundColor: string
  gridModeEnabled: boolean
  zenModeEnabled: boolean
  scrollX: number
  scrollY: number
  zoomValue: number
}

export type PersistedCanvasElement = Prisma.InputJsonObject

export interface LocalBoardDraftRecord {
  boardId: string
  boardName: string
  canvasTheme: CanvasTheme
  elements: PersistedCanvasElement[]
  settings: CanvasSceneSettings
  baseVersion: number
  isDirty: boolean
  localUpdatedAt: string
}

export interface CloudConflictSnapshot {
  boardName: string
  canvasTheme: CanvasTheme
  elements: PersistedCanvasElement[]
  settings: CanvasSceneSettings
  version: number
  updatedAt: string
}

type JsonInputMember = Prisma.InputJsonValue | null

const JSON_INPUT_MEMBER_SCHEMA: z.ZodType<JsonInputMember> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(JSON_INPUT_MEMBER_SCHEMA),
    z.record(z.string(), JSON_INPUT_MEMBER_SCHEMA),
  ])
)

const PERSISTED_ELEMENT_SCHEMA: z.ZodType<PersistedCanvasElement> = z.record(
  z.string(),
  JSON_INPUT_MEMBER_SCHEMA
)

const CANVAS_THEME_ENUM_MAP = {
  DOT: "DOT",
  GRID: "GRID",
  PLAIN: "PLAIN",
  CHALKBOARD: "CHALKBOARD",
} as const satisfies Record<CanvasTheme, CanvasTheme>

export const CANVAS_THEME_SCHEMA = z.enum(CANVAS_THEME_ENUM_MAP)

export const CANVAS_SCENE_SETTINGS_SCHEMA = z.object({
  theme: CANVAS_THEME_SCHEMA,
  viewBackgroundColor: z.string().min(1).max(64).default("transparent"),
  gridModeEnabled: z.boolean().default(false),
  zenModeEnabled: z.boolean().default(false),
  scrollX: z.number().finite().default(0),
  scrollY: z.number().finite().default(0),
  zoomValue: z.number().finite().min(0.1).max(30).default(1),
})

export const PERSIST_BOARD_SCENE_REQUEST_SCHEMA = z.object({
  elements: z.array(PERSISTED_ELEMENT_SCHEMA).max(20_000),
  settings: CANVAS_SCENE_SETTINGS_SCHEMA,
  canvasTheme: CANVAS_THEME_SCHEMA,
  boardName: z.string().trim().min(1).max(BOARD_NAME_MAX_LENGTH).optional(),
  baseVersion: z.number().int().min(1),
  forceOverwrite: z.boolean().default(false),
})

export type PersistBoardSceneRequest = z.infer<
  typeof PERSIST_BOARD_SCENE_REQUEST_SCHEMA
>

export type PersistBoardSceneResponse =
  | {
      ok: true
      version: number
      updatedAt: string
      elementsCount: number
    }
  | {
      ok: false
      code: "VERSION_CONFLICT"
      serverScene: CloudConflictSnapshot
    }
  | {
      ok: false
      code: "UNAUTHORIZED" | "NOT_FOUND" | "INVALID_PAYLOAD" | "INTERNAL_ERROR"
      error: string
    }

export function buildDefaultCanvasSceneSettings(
  canvasTheme: CanvasTheme
): CanvasSceneSettings {
  return {
    theme: canvasTheme,
    viewBackgroundColor: "transparent",
    gridModeEnabled: false,
    zenModeEnabled: false,
    scrollX: 0,
    scrollY: 0,
    zoomValue: 1,
  }
}

export function parseCanvasSceneSettings(
  rawSettings: unknown,
  fallbackTheme: CanvasTheme
): CanvasSceneSettings {
  const defaults = buildDefaultCanvasSceneSettings(fallbackTheme)
  if (typeof rawSettings !== "object" || rawSettings === null) {
    return defaults
  }

  const candidate = {
    ...defaults,
    ...rawSettings,
  }
  const parsed = CANVAS_SCENE_SETTINGS_SCHEMA.safeParse(candidate)
  return parsed.success ? parsed.data : defaults
}

export function sanitizePersistedElement(
  element: PersistedCanvasElement
): PersistedCanvasElement {
  if (element.type !== "iframe") {
    return element
  }

  const rawCustomData = element.customData
  if (
    typeof rawCustomData !== "object" ||
    rawCustomData === null ||
    Array.isArray(rawCustomData) ||
    !("generationData" in rawCustomData)
  ) {
    return element
  }

  const { generationData: _discardedGenerationData, ...safeCustomData } =
    rawCustomData
  return {
    ...element,
    customData: safeCustomData,
  }
}

export function parsePersistedCanvasElements(
  rawElements: unknown
): PersistedCanvasElement[] {
  const parsed = z.array(PERSISTED_ELEMENT_SCHEMA).safeParse(rawElements)
  if (!parsed.success) {
    return []
  }
  return parsed.data.map(sanitizePersistedElement)
}

export function countActiveCanvasElements(
  elements: readonly PersistedCanvasElement[]
): number {
  let activeCount = 0
  for (const element of elements) {
    if (element.isDeleted !== true) {
      activeCount += 1
    }
  }
  return activeCount
}

export function buildBoardSceneFingerprint(params: {
  sceneVersion: number
  boardName: string
  canvasTheme: CanvasTheme
  settings: CanvasSceneSettings
}): string {
  return [
    params.sceneVersion,
    params.boardName,
    params.canvasTheme,
    params.settings.viewBackgroundColor,
    params.settings.gridModeEnabled ? "1" : "0",
    params.settings.zenModeEnabled ? "1" : "0",
  ].join("|")
}
