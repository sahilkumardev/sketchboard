"use client"

import { useCallback, useState } from "react"
import { useStore } from "zustand"

import { BoardConflictBanner } from "@/features/canvas/components/board-conflict-banner"
import { BoardSettingsMenu } from "@/features/canvas/components/board-settings-menu"
import ExcalidrawStage from "@/features/canvas/components/excalidraw-stage"
import { useBoardSyncEngine } from "@/features/canvas/hooks/use-board-sync-engine"
import { useCanvasShortcuts } from "@/features/canvas/hooks/use-canvas-shortcuts"
import { createBoardEditorStore } from "@/features/canvas/store/board-editor-store"
import { HugeiconsLibraryMenu } from "@/features/icons/components/hugeicons-library-menu"
import type { AuthorizedWorkspaceBoard } from "@/features/workspace/lib/types"

export default function BoardEditorClient({
  board,
}: {
  board: AuthorizedWorkspaceBoard
}) {
  const [editorStore] = useState(() => createBoardEditorStore(board))
  const canvasTheme = useStore(editorStore, (state) => state.canvasTheme)
  const boardMode = useStore(editorStore, (state) => state.boardMode)

  const {
    hydratedInitialData,
    registerExcalidrawApi,
    handleExcalidrawSceneChange,
    changeBoardCanvasTheme,
    changeBoardMode,
    commitBoardRename,
    getExcalidrawApi,
    triggerManualCloudSync,
    resolveConflictWithLocalDraft,
    resolveConflictWithCloudScene,
  } = useBoardSyncEngine(board, editorStore)

  const renderTopRightSettingsMenu = useCallback(
    () => (
      <div className="flex items-center gap-2">
        <HugeiconsLibraryMenu
          boardMode={boardMode}
          getExcalidrawApi={getExcalidrawApi}
        />
        <BoardSettingsMenu
          organizationName={board.organizationName}
          editorStore={editorStore}
          onRenameBoard={commitBoardRename}
          onChangeCanvasTheme={changeBoardCanvasTheme}
          onChangeBoardMode={changeBoardMode}
          onTriggerManualSync={triggerManualCloudSync}
        />
      </div>
    ),
    [
      board.organizationName,
      changeBoardCanvasTheme,
      changeBoardMode,
      getExcalidrawApi,
      boardMode,
      commitBoardRename,
      editorStore,
      triggerManualCloudSync,
    ]
  )

  useCanvasShortcuts({
    boardMode,
    canvasTheme,
    onChangeBoardMode: changeBoardMode,
    onChangeCanvasTheme: changeBoardCanvasTheme,
  })

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-background text-foreground">
      <section
        aria-label="Sketchboard infinite canvas"
        className="relative flex size-full"
      >
        {hydratedInitialData ? (
          <ExcalidrawStage
            canvasTheme={canvasTheme}
            boardMode={boardMode}
            initialData={hydratedInitialData}
            onRegisterApi={registerExcalidrawApi}
            onSceneChange={handleExcalidrawSceneChange}
            renderTopRightUI={renderTopRightSettingsMenu}
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-paper">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Initializing canvas...
            </span>
          </div>
        )}
      </section>

      <BoardConflictBanner
        editorStore={editorStore}
        onKeepLocalDraft={resolveConflictWithLocalDraft}
        onLoadCloudVersion={() => {
          void resolveConflictWithCloudScene()
        }}
      />
    </main>
  )
}
