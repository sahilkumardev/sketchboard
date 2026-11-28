"use client"

import "@excalidraw/excalidraw/index.css"
import "@/styles/excalidraw-theme.css"

import { Excalidraw } from "@excalidraw/excalidraw"
import type {
  AppState,
  ExcalidrawImperativeAPI,
  ExcalidrawInitialDataState,
  ExcalidrawProps,
} from "@excalidraw/excalidraw/types"

import {
  getCanvasSurfaceStyle,
  getExcalidrawColorScheme,
} from "@/features/canvas/lib/canvas-presets"
import type {
  ExcalidrawSceneElements,
  ExcalidrawSceneFiles,
} from "@/features/canvas/lib/excalidraw-serialization"
import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"

declare global {
  interface Window {
    EXCALIDRAW_ASSET_PATH?: string
  }
}

if (typeof window !== "undefined") {
  window.EXCALIDRAW_ASSET_PATH = "/"
}

const EXCALIDRAW_UI_OPTIONS = {
  canvasActions: {
    saveToActiveFile: false,
    loadScene: true,
    export: { saveFileToDisk: true },
    toggleTheme: false,
  },
} as const

interface ExcalidrawStageProps {
  canvasTheme: CanvasSurface
  boardMode: BoardMode
  initialData: ExcalidrawInitialDataState
  onRegisterApi: (api: ExcalidrawImperativeAPI) => void
  onSceneChange: (
    elements: ExcalidrawSceneElements,
    appState: AppState,
    files: ExcalidrawSceneFiles
  ) => void
  renderTopRightUI: NonNullable<ExcalidrawProps["renderTopRightUI"]>
}

export default function ExcalidrawStage({
  canvasTheme,
  boardMode,
  initialData,
  onRegisterApi,
  onSceneChange,
  renderTopRightUI,
}: ExcalidrawStageProps) {
  return (
    <div
      data-board-mode={boardMode}
      style={getCanvasSurfaceStyle(canvasTheme, boardMode)}
      className="sketchspace-canvas relative size-full flex-1 overflow-hidden"
    >
      <Excalidraw
        excalidrawAPI={onRegisterApi}
        initialData={initialData}
        onChange={onSceneChange}
        theme={getExcalidrawColorScheme(boardMode)}
        UIOptions={EXCALIDRAW_UI_OPTIONS}
        renderTopRightUI={renderTopRightUI}
      />
    </div>
  )
}
