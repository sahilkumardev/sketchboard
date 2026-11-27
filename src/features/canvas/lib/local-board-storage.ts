import { del, get, set } from "idb-keyval"
import { z } from "zod"

import {
  CANVAS_SCENE_SETTINGS_SCHEMA,
  CANVAS_THEME_SCHEMA,
  type LocalBoardDraftRecord,
  parsePersistedCanvasElements,
} from "@/features/canvas/lib/canvas-scene-types"

const LOCAL_BOARD_STORAGE_KEY_PREFIX = "sketchspace:board:v1:"

const LOCAL_BOARD_DRAFT_METADATA_SCHEMA = z.object({
  boardId: z.string().min(1),
  boardName: z.string().min(1),
  canvasTheme: CANVAS_THEME_SCHEMA,
  elements: z.unknown(),
  settings: CANVAS_SCENE_SETTINGS_SCHEMA,
  baseVersion: z.number().int().min(1),
  isDirty: z.boolean(),
  localUpdatedAt: z.string().min(1),
})

function buildLocalBoardKey(boardId: string): string {
  return `${LOCAL_BOARD_STORAGE_KEY_PREFIX}${boardId}`
}

export async function readLocalBoardDraft(
  boardId: string
): Promise<LocalBoardDraftRecord | null> {
  if (typeof window === "undefined") {
    return null
  }

  try {
    const storedValue = await get<unknown>(buildLocalBoardKey(boardId))
    const parsed = LOCAL_BOARD_DRAFT_METADATA_SCHEMA.safeParse(storedValue)
    if (!parsed.success) {
      return null
    }

    return {
      ...parsed.data,
      elements: parsePersistedCanvasElements(parsed.data.elements),
    }
  } catch {
    return null
  }
}

export async function writeLocalBoardDraft(
  draft: LocalBoardDraftRecord
): Promise<boolean> {
  if (typeof window === "undefined") {
    return false
  }

  try {
    await set(buildLocalBoardKey(draft.boardId), draft)
    return true
  } catch {
    return false
  }
}

export async function deleteLocalBoardDraft(boardId: string): Promise<void> {
  if (typeof window === "undefined") {
    return
  }

  try {
    await del(buildLocalBoardKey(boardId))
  } catch {
    // Ignore storage cleanup failures in restricted browser contexts.
  }
}
