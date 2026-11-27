"use client"

import "@excalidraw/excalidraw/index.css"
import "@/styles/excalidraw-theme.css"

import { Excalidraw } from "@excalidraw/excalidraw"
import type {
  AppState,
  ExcalidrawImperativeAPI,
  ExcalidrawInitialDataState,
} from "@excalidraw/excalidraw/types"

import type { ExcalidrawSceneElements } from "@/features/canvas/hooks/use-board-sync-engine"
import {
  getCanvasSurfaceStyle,
  getExcalidrawColorScheme,
} from "@/features/canvas/lib/canvas-presets"
import type { CanvasTheme } from "@/generated/client"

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
  canvasTheme: CanvasTheme
  initialData: ExcalidrawInitialDataState
  onRegisterApi: (api: ExcalidrawImperativeAPI) => void
  onSceneChange: (elements: ExcalidrawSceneElements, appState: AppState) => void
}

export default function ExcalidrawStage({
  canvasTheme,
  initialData,
  onRegisterApi,
  onSceneChange,
}: ExcalidrawStageProps) {
  return (
    <div
      style={getCanvasSurfaceStyle(canvasTheme)}
      className="sketchspace-canvas relative size-full flex-1 overflow-hidden"
    >
      <Excalidraw
        excalidrawAPI={onRegisterApi}
        initialData={initialData}
        onChange={onSceneChange}
        theme={getExcalidrawColorScheme(canvasTheme)}
        UIOptions={EXCALIDRAW_UI_OPTIONS}
      />
    </div>
  )
}
