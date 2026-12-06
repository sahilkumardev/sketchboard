import { del, get, set } from "idb-keyval";
import { z } from "zod";

import {
  BOARD_MODE_SCHEMA,
  inferBoardModeFromLegacyTheme,
  type LocalBoardDraftRecord,
  normalizeCanvasSurface,
  parseCanvasSceneSettings,
  parsePersistedCanvasElements,
} from "@/boards/lib/canvas-scene-types";

const LOCAL_BOARD_STORAGE_KEY_PREFIX = "sketchboard:board:v1:";

const LOCAL_BOARD_DRAFT_METADATA_SCHEMA = z.object({
  boardId: z.string().min(1),
  boardTitle: z.string().min(1),
  canvasTheme: z.string().min(1),
  boardMode: BOARD_MODE_SCHEMA.optional(),
  elements: z.unknown(),
  settings: z.unknown(),
  baseVersion: z.number().int().min(1),
  isDirty: z.boolean(),
  localUpdatedAt: z.string().min(1),
});

function buildLocalBoardKey(boardId: string): string {
  return `${LOCAL_BOARD_STORAGE_KEY_PREFIX}${boardId}`;
}

export async function readLocalBoardDraft(
  boardId: string,
): Promise<LocalBoardDraftRecord | null> {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedValue = await get<unknown>(buildLocalBoardKey(boardId));
    const parsed = LOCAL_BOARD_DRAFT_METADATA_SCHEMA.safeParse(storedValue);
    if (!parsed.success) {
      return null;
    }

    const normalizedSurface = normalizeCanvasSurface(parsed.data.canvasTheme);
    const resolvedMode =
      parsed.data.boardMode ??
      inferBoardModeFromLegacyTheme(parsed.data.canvasTheme);
    const parsedSettings = parseCanvasSceneSettings(
      parsed.data.settings,
      parsed.data.canvasTheme === "CHALKBOARD"
        ? "CHALKBOARD"
        : normalizedSurface,
    );

    return {
      boardId: parsed.data.boardId,
      boardTitle: parsed.data.boardTitle,
      canvasTheme: normalizedSurface,
      boardMode: resolvedMode,
      elements: parsePersistedCanvasElements(parsed.data.elements),
      settings: {
        ...parsedSettings,
        theme: normalizedSurface,
        boardMode: resolvedMode,
      },
      baseVersion: parsed.data.baseVersion,
      isDirty: parsed.data.isDirty,
      localUpdatedAt: parsed.data.localUpdatedAt,
    };
  } catch {
    return null;
  }
}

export async function writeLocalBoardDraft(
  draft: LocalBoardDraftRecord,
): Promise<boolean> {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    await set(buildLocalBoardKey(draft.boardId), draft);
    return true;
  } catch {
    return false;
  }
}

export async function deleteLocalBoardDraft(boardId: string): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  try {
    await del(buildLocalBoardKey(boardId));
  } catch {
    // Ignore cleanup failures in restricted browser storage contexts.
  }
}
