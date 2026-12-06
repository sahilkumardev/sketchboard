import {
  CaptureUpdateAction,
  convertToExcalidrawElements,
  restoreElements,
} from "@excalidraw/excalidraw";
import type {
  AppState,
  BinaryFileData,
  ExcalidrawImperativeAPI,
  ExcalidrawProps,
} from "@excalidraw/excalidraw/types";

import type { BoardMode, CanvasSurface } from "@/boards/lib/board-types";
import { buildStarterPresetSkeletons } from "@/boards/lib/canvas-presets";
import {
  type CanvasSceneSettings,
  type PersistedCanvasElement,
  parsePersistedCanvasElements,
  sanitizePersistedElement,
} from "@/boards/lib/canvas-scene-types";
import {
  BOARD_FILE_ID_SCHEMA,
  type CachedBoardFile,
  isAllowedBoardFileMimeType,
} from "@/cloudinary/lib/constants";
import type { SketchPreset } from "@/generated/client";

export type ExcalidrawSceneElements = Parameters<
  NonNullable<ExcalidrawProps["onChange"]>
>[0];
export type ExcalidrawSceneFiles = Parameters<
  NonNullable<ExcalidrawProps["onChange"]>
>[2];

type ExcalidrawSingleElement = ExcalidrawSceneElements[number];

function isRestorableExcalidrawElement(
  candidate: PersistedCanvasElement,
): candidate is ExcalidrawSingleElement & PersistedCanvasElement {
  return (
    typeof candidate.id === "string" &&
    typeof candidate.type === "string" &&
    typeof candidate.x === "number" &&
    typeof candidate.y === "number"
  );
}

export function restorePersistedElementsForExcalidraw(
  persistedElements: readonly PersistedCanvasElement[],
): ExcalidrawSceneElements {
  const validElements = persistedElements
    .map(sanitizePersistedElement)
    .filter(isRestorableExcalidrawElement);

  return restoreElements(validElements, null);
}

export function serializeActiveElementsForStorage(
  elements: ExcalidrawSceneElements,
): PersistedCanvasElement[] {
  const activeElements = elements.filter((element) => !element.isDeleted);
  const clonedJson: unknown = JSON.parse(JSON.stringify(activeElements));
  return parsePersistedCanvasElements(clonedJson);
}

export function extractPersistableSceneSettings(
  appState: AppState,
  canvasTheme: CanvasSurface,
  boardMode: BoardMode,
): CanvasSceneSettings {
  return {
    theme: canvasTheme,
    boardMode,
    viewBackgroundColor: appState.viewBackgroundColor || "transparent",
    gridModeEnabled: Boolean(appState.gridModeEnabled),
    zenModeEnabled: Boolean(appState.zenModeEnabled),
    scrollX: Number.isFinite(appState.scrollX) ? appState.scrollX : 0,
    scrollY: Number.isFinite(appState.scrollY) ? appState.scrollY : 0,
    zoomValue: Number.isFinite(appState.zoom.value) ? appState.zoom.value : 1,
  };
}

export function collectActiveExcalidrawImageFileIds(
  elements: ExcalidrawSceneElements,
): Set<string> {
  const activeFileIds = new Set<string>();
  for (const element of elements) {
    if (
      element.type === "image" &&
      !element.isDeleted &&
      element.fileId !== null &&
      BOARD_FILE_ID_SCHEMA.safeParse(element.fileId).success
    ) {
      activeFileIds.add(element.fileId);
    }
  }
  return activeFileIds;
}

export function toExcalidrawBinaryFileData(
  file: CachedBoardFile,
): BinaryFileData {
  return {
    id: file.id as BinaryFileData["id"],
    mimeType: file.mimeType,
    dataURL: file.dataURL as BinaryFileData["dataURL"],
    created: file.created,
  };
}

export function toCachedBoardFile(
  fileData: BinaryFileData,
): CachedBoardFile | null {
  if (!BOARD_FILE_ID_SCHEMA.safeParse(fileData.id).success) {
    return null;
  }
  if (!isAllowedBoardFileMimeType(fileData.mimeType)) {
    return null;
  }
  if (!fileData.dataURL.startsWith("data:")) {
    return null;
  }

  return {
    id: fileData.id,
    mimeType: fileData.mimeType,
    dataURL: fileData.dataURL,
    created: fileData.created,
  };
}

export function insertStarterPresetIntoExcalidraw(params: {
  api: ExcalidrawImperativeAPI;
  preset: Exclude<SketchPreset, "BLANK">;
}): void {
  const { api, preset } = params;
  const createdElements = convertToExcalidrawElements(
    buildStarterPresetSkeletons(preset),
  );
  if (createdElements.length === 0) {
    return;
  }

  let minX = Number.POSITIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;

  for (const element of createdElements) {
    const x1 = Math.min(element.x, element.x + element.width);
    const x2 = Math.max(element.x, element.x + element.width);
    const y1 = Math.min(element.y, element.y + element.height);
    const y2 = Math.max(element.y, element.y + element.height);
    if (x1 < minX) minX = x1;
    if (x2 > maxX) maxX = x2;
    if (y1 < minY) minY = y1;
    if (y2 > maxY) maxY = y2;
  }

  const appState = api.getAppState();
  const zoomValue =
    Number.isFinite(appState.zoom.value) && appState.zoom.value > 0
      ? appState.zoom.value
      : 1;
  const viewportCenterX = -appState.scrollX + appState.width / (2 * zoomValue);
  const viewportCenterY = -appState.scrollY + appState.height / (2 * zoomValue);
  const offsetX = Math.round(viewportCenterX - (minX + maxX) / 2);
  const offsetY = Math.round(viewportCenterY - (minY + maxY) / 2);

  const selectedElementIds: Record<string, true> = {};
  const placedElements = createdElements.map((element) => {
    selectedElementIds[element.id] = true;
    return {
      ...element,
      x: element.x + offsetX,
      y: element.y + offsetY,
    };
  });

  api.updateScene({
    elements: [...api.getSceneElements(), ...placedElements],
    appState: {
      selectedElementIds,
    },
    captureUpdate: CaptureUpdateAction.IMMEDIATELY,
  });
}
