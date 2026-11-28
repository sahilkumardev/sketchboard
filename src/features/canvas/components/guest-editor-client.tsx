"use client"

import { useCallback, useState } from "react"
import { useStore } from "zustand"

import ExcalidrawStage from "@/features/canvas/components/excalidraw-stage"
import { GuestSettingsMenu } from "@/features/canvas/components/guest-settings-menu"
import { SaveGuestBoardDialog } from "@/features/canvas/components/save-guest-board-dialog"
import { useCanvasShortcuts } from "@/features/canvas/hooks/use-canvas-shortcuts"
import { useGuestCanvasEngine } from "@/features/canvas/hooks/use-guest-canvas-engine"
import { createGuestEditorStore } from "@/features/canvas/store/guest-editor-store"
import { HugeiconsLibraryMenu } from "@/features/icons/components/hugeicons-library-menu"

interface GuestEditorClientProps {
  isAuthenticated: boolean
  shouldPromptImport: boolean
}

export default function GuestEditorClient({
  isAuthenticated,
  shouldPromptImport,
}: GuestEditorClientProps) {
  const [editorStore] = useState(() => createGuestEditorStore())
  const canvasTheme = useStore(editorStore, (state) => state.canvasTheme)
  const boardMode = useStore(editorStore, (state) => state.boardMode)

  const {
    hydratedInitialData,
    registerExcalidrawApi,
    handleExcalidrawSceneChange,
    changeGuestCanvasTheme,
    getExcalidrawApi,
    changeGuestBoardMode,
    clearGuestCanvas,
    startSignInFlow,
    promoteGuestBoardToWorkspace,
  } = useGuestCanvasEngine({
    isAuthenticated,
    shouldPromptImport,
    editorStore,
  })

  const renderTopRightMenu = useCallback(
    () => (
      <div className="flex items-center gap-2">
        <HugeiconsLibraryMenu
          boardMode={boardMode}
          getExcalidrawApi={getExcalidrawApi}
        />
        <GuestSettingsMenu
          isAuthenticated={isAuthenticated}
          editorStore={editorStore}
          onChangeCanvasTheme={changeGuestCanvasTheme}
          onChangeBoardMode={changeGuestBoardMode}
          onClearCanvas={() => {
            void clearGuestCanvas()
          }}
          onStartSignInFlow={() => {
            void startSignInFlow()
          }}
          onOpenSaveDialog={() => editorStore.getState().openSaveDialog()}
        />
      </div>
    ),
    [
      boardMode,
      changeGuestBoardMode,
      changeGuestCanvasTheme,
      clearGuestCanvas,
      editorStore,
      getExcalidrawApi,
      isAuthenticated,
      startSignInFlow,
    ]
  )

  useCanvasShortcuts({
    boardMode,
    canvasTheme,
    onChangeBoardMode: changeGuestBoardMode,
    onChangeCanvasTheme: changeGuestCanvasTheme,
  })

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-background text-foreground">
      <section
        aria-label="Sketchboard guest canvas"
        className="relative flex size-full"
      >
        {hydratedInitialData ? (
          <ExcalidrawStage
            canvasTheme={canvasTheme}
            boardMode={boardMode}
            initialData={hydratedInitialData}
            onRegisterApi={registerExcalidrawApi}
            onSceneChange={handleExcalidrawSceneChange}
            renderTopRightUI={renderTopRightMenu}
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-paper">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Initializing canvas...
            </span>
          </div>
        )}
      </section>

      <SaveGuestBoardDialog
        editorStore={editorStore}
        onConfirmSave={(boardName) => {
          void promoteGuestBoardToWorkspace(boardName)
        }}
      />
    </main>
  )
}
