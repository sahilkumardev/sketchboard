import { restoreElements } from "@excalidraw/excalidraw"
import type {
  AppState,
  BinaryFileData,
  ExcalidrawProps,
} from "@excalidraw/excalidraw/types"

import {
  type CanvasSceneSettings,
  type PersistedCanvasElement,
  parsePersistedCanvasElements,
  sanitizePersistedElement,
} from "@/features/canvas/lib/canvas-scene-types"
import {
  type CachedWorkspaceFile,
  isAllowedWorkspaceFileMimeType,
  WORKSPACE_FILE_ID_SCHEMA,
} from "@/features/cloudinary/lib/constants"
import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"

export type ExcalidrawSceneElements = Parameters<
  NonNullable<ExcalidrawProps["onChange"]>
>[0]
export type ExcalidrawSceneFiles = Parameters<
  NonNullable<ExcalidrawProps["onChange"]>
>[2]

type ExcalidrawSingleElement = ExcalidrawSceneElements[number]

function isRestorableExcalidrawElement(
  candidate: PersistedCanvasElement
): candidate is ExcalidrawSingleElement & PersistedCanvasElement {
  return (
    typeof candidate.id === "string" &&
    typeof candidate.type === "string" &&
    typeof candidate.x === "number" &&
    typeof candidate.y === "number"
  )
}

export function restorePersistedElementsForExcalidraw(
  persistedElements: readonly PersistedCanvasElement[]
): ExcalidrawSceneElements {
  const validElements = persistedElements
    .map(sanitizePersistedElement)
    .filter(isRestorableExcalidrawElement)

  return restoreElements(validElements, null)
}

export function serializeActiveElementsForStorage(
  elements: ExcalidrawSceneElements
): PersistedCanvasElement[] {
  const activeElements = elements.filter((element) => !element.isDeleted)
  const clonedJson: unknown = JSON.parse(JSON.stringify(activeElements))
  return parsePersistedCanvasElements(clonedJson)
}

export function extractPersistableSceneSettings(
  appState: AppState,
  canvasTheme: CanvasSurface,
  boardMode: BoardMode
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
  }
}

export function collectActiveExcalidrawImageFileIds(
  elements: ExcalidrawSceneElements
): Set<string> {
  const activeFileIds = new Set<string>()
  for (const element of elements) {
    if (
      element.type === "image" &&
      !element.isDeleted &&
      element.fileId !== null &&
      WORKSPACE_FILE_ID_SCHEMA.safeParse(element.fileId).success
    ) {
      activeFileIds.add(element.fileId)
    }
  }
  return activeFileIds
}

export function toExcalidrawBinaryFileData(
  file: CachedWorkspaceFile
): BinaryFileData {
  return {
    id: file.id as BinaryFileData["id"],
    mimeType: file.mimeType,
    dataURL: file.dataURL as BinaryFileData["dataURL"],
    created: file.created,
  }
}

export function toCachedWorkspaceFile(
  fileData: BinaryFileData
): CachedWorkspaceFile | null {
  if (!WORKSPACE_FILE_ID_SCHEMA.safeParse(fileData.id).success) {
    return null
  }
  if (!isAllowedWorkspaceFileMimeType(fileData.mimeType)) {
    return null
  }
  if (!fileData.dataURL.startsWith("data:")) {
    return null
  }

  return {
    id: fileData.id,
    mimeType: fileData.mimeType,
    dataURL: fileData.dataURL,
    created: fileData.created,
  }
}
