import { z } from "zod";

import { WORKSPACE_FILE_ID_SCHEMA } from "@/features/cloudinary/lib/constants";
import { BOARD_NAME_MAX_LENGTH } from "@/features/workspace/lib/constants";
import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types";
import type { CanvasTheme, Prisma } from "@/generated/client";

export const LOCAL_SAVE_DEBOUNCE_MS = 400;
export const CLOUD_IDLE_SYNC_DEBOUNCE_MS = 30_000;
export const MAX_SCENE_REQUEST_BYTES = 4 * 1024 * 1024;
export const KEEPALIVE_SAFE_PAYLOAD_BYTES = 60 * 1024;

export type BoardSyncStatus =
  | "hydrating"
  | "synced"
  | "saved-local"
  | "syncing"
  | "offline"
  | "conflict"
  | "error";

export type CanvasSceneSettings = {
  theme: CanvasSurface;
  boardMode: BoardMode;
  viewBackgroundColor: string;
  gridModeEnabled: boolean;
  zenModeEnabled: boolean;
  scrollX: number;
  scrollY: number;
  zoomValue: number;
};

export type PersistedCanvasElement = Prisma.InputJsonObject;

export interface LocalBoardDraftRecord {
  boardId: string;
  boardName: string;
  canvasTheme: CanvasSurface;
  boardMode: BoardMode;
  elements: PersistedCanvasElement[];
  settings: CanvasSceneSettings;
  baseVersion: number;
  isDirty: boolean;
  localUpdatedAt: string;
}

export interface CloudConflictSnapshot {
  boardName: string;
  canvasTheme: CanvasSurface;
  boardMode: BoardMode;
  elements: PersistedCanvasElement[];
  settings: CanvasSceneSettings;
  version: number;
  updatedAt: string;
}

type JsonInputMember = Prisma.InputJsonValue | null;

const JSON_INPUT_MEMBER_SCHEMA: z.ZodType<JsonInputMember> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(JSON_INPUT_MEMBER_SCHEMA),
    z.record(z.string(), JSON_INPUT_MEMBER_SCHEMA),
  ]),
);

const PERSISTED_ELEMENT_SCHEMA: z.ZodType<PersistedCanvasElement> = z.record(
  z.string(),
  JSON_INPUT_MEMBER_SCHEMA,
);

const CANVAS_SURFACE_ENUM_MAP = {
  DOT: "DOT",
  GRID: "GRID",
  PLAIN: "PLAIN",
} as const satisfies Record<CanvasSurface, CanvasSurface>;

const BOARD_MODE_ENUM_MAP = {
  LIGHT: "LIGHT",
  DARK: "DARK",
  GREEN: "GREEN",
} as const satisfies Record<BoardMode, BoardMode>;

export const CANVAS_SURFACE_SCHEMA = z.enum(CANVAS_SURFACE_ENUM_MAP);
export const BOARD_MODE_SCHEMA = z.enum(BOARD_MODE_ENUM_MAP);

export const CANVAS_SCENE_SETTINGS_SCHEMA = z.object({
  theme: CANVAS_SURFACE_SCHEMA,
  boardMode: BOARD_MODE_SCHEMA,
  viewBackgroundColor: z.string().min(1).max(64).default("transparent"),
  gridModeEnabled: z.boolean().default(false),
  zenModeEnabled: z.boolean().default(false),
  scrollX: z.number().finite().default(0),
  scrollY: z.number().finite().default(0),
  zoomValue: z.number().finite().min(0.1).max(30).default(1),
});

export const PERSIST_BOARD_SCENE_REQUEST_SCHEMA = z.object({
  elements: z.array(PERSISTED_ELEMENT_SCHEMA).max(20_000),
  settings: CANVAS_SCENE_SETTINGS_SCHEMA,
  canvasTheme: CANVAS_SURFACE_SCHEMA,
  boardMode: BOARD_MODE_SCHEMA,
  boardName: z.string().trim().min(1).max(BOARD_NAME_MAX_LENGTH).optional(),
  baseVersion: z.number().int().min(1),
  forceOverwrite: z.boolean().default(false),
});

export type PersistBoardSceneRequest = z.infer<
  typeof PERSIST_BOARD_SCENE_REQUEST_SCHEMA
>;

export type PersistBoardSceneResponse =
  | {
      ok: true;
      version: number;
      updatedAt: string;
      elementsCount: number;
      prunedFileIds: string[];
    }
  | {
      ok: false;
      code: "VERSION_CONFLICT";
      serverScene: CloudConflictSnapshot;
    }
  | {
      ok: false;
      code: "UNAUTHORIZED" | "NOT_FOUND" | "INVALID_PAYLOAD" | "INTERNAL_ERROR";
      error: string;
    };

export function normalizeCanvasSurface(
  rawTheme: CanvasTheme | string,
): CanvasSurface {
  if (rawTheme === "GRID" || rawTheme === "PLAIN" || rawTheme === "DOT") {
    return rawTheme;
  }
  return "DOT";
}

export function inferBoardModeFromLegacyTheme(
  rawTheme: CanvasTheme | string,
): BoardMode {
  return rawTheme === "CHALKBOARD" ? "GREEN" : "LIGHT";
}

export function buildDefaultCanvasSceneSettings(
  surface: CanvasSurface,
  boardMode: BoardMode,
): CanvasSceneSettings {
  return {
    theme: surface,
    boardMode,
    viewBackgroundColor: "transparent",
    gridModeEnabled: false,
    zenModeEnabled: false,
    scrollX: 0,
    scrollY: 0,
    zoomValue: 1,
  };
}

export function parseCanvasSceneSettings(
  rawSettings: unknown,
  fallbackTheme: CanvasTheme,
): CanvasSceneSettings {
  const defaultSurface = normalizeCanvasSurface(fallbackTheme);
  const defaultMode = inferBoardModeFromLegacyTheme(fallbackTheme);
  const defaults = buildDefaultCanvasSceneSettings(defaultSurface, defaultMode);

  if (typeof rawSettings !== "object" || rawSettings === null) {
    return defaults;
  }

  const record = rawSettings as Record<string, unknown>;
  const rawSurface =
    typeof record.theme === "string" ? record.theme : fallbackTheme;
  const normalizedSurface = normalizeCanvasSurface(rawSurface);
  const normalizedBoardMode = BOARD_MODE_SCHEMA.safeParse(record.boardMode)
    .success
    ? (record.boardMode as BoardMode)
    : inferBoardModeFromLegacyTheme(rawSurface);

  const parsed = CANVAS_SCENE_SETTINGS_SCHEMA.safeParse({
    ...defaults,
    ...record,
    theme: normalizedSurface,
    boardMode: normalizedBoardMode,
  });

  return parsed.success ? parsed.data : defaults;
}

export function sanitizePersistedElement(
  element: PersistedCanvasElement,
): PersistedCanvasElement {
  if (element.type !== "iframe") {
    return element;
  }

  const rawCustomData = element.customData;
  if (
    typeof rawCustomData !== "object" ||
    rawCustomData === null ||
    Array.isArray(rawCustomData) ||
    !("generationData" in rawCustomData)
  ) {
    return element;
  }

  const { generationData: _discardedGenerationData, ...safeCustomData } =
    rawCustomData;
  return {
    ...element,
    customData: safeCustomData,
  };
}

export function parsePersistedCanvasElements(
  rawElements: unknown,
): PersistedCanvasElement[] {
  const parsed = z.array(PERSISTED_ELEMENT_SCHEMA).safeParse(rawElements);
  if (!parsed.success) {
    return [];
  }
  return parsed.data.map(sanitizePersistedElement);
}

export function countActiveCanvasElements(
  elements: readonly PersistedCanvasElement[],
): number {
  let activeCount = 0;
  for (const element of elements) {
    if (element.isDeleted !== true) {
      activeCount += 1;
    }
  }
  return activeCount;
}

export function buildBoardSceneFingerprint(params: {
  sceneVersion: number;
  boardName: string;
  canvasTheme: CanvasSurface;
  boardMode: BoardMode;
  settings: CanvasSceneSettings;
}): string {
  return [
    params.sceneVersion,
    params.boardName,
    params.canvasTheme,
    params.boardMode,
    params.settings.viewBackgroundColor,
    params.settings.gridModeEnabled ? "1" : "0",
    params.settings.zenModeEnabled ? "1" : "0",
  ].join("|");
}

export function extractReferencedImageFileIds(
  elements: readonly PersistedCanvasElement[],
): string[] {
  const referencedFileIds = new Set<string>();

  for (const element of elements) {
    if (
      element.type === "image" &&
      element.isDeleted !== true &&
      typeof element.fileId === "string" &&
      WORKSPACE_FILE_ID_SCHEMA.safeParse(element.fileId).success
    ) {
      referencedFileIds.add(element.fileId);
    }
  }

  return Array.from(referencedFileIds);
}
