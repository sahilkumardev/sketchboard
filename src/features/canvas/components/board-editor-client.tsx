"use client"

import { useState } from "react"
import { useStore } from "zustand"

import { BoardConflictBanner } from "@/features/canvas/components/board-conflict-banner"
import { BoardTopBar } from "@/features/canvas/components/board-top-bar"
import ExcalidrawStage from "@/features/canvas/components/excalidraw-stage"
import { useBoardSyncEngine } from "@/features/canvas/hooks/use-board-sync-engine"
import { createBoardEditorStore } from "@/features/canvas/store/board-editor-store"
import type { AuthorizedWorkspaceBoard } from "@/features/workspace/lib/types"

export default function BoardEditorClient({
  board,
}: {
  board: AuthorizedWorkspaceBoard
}) {
  const [editorStore] = useState(() => createBoardEditorStore(board))
  const canvasTheme = useStore(editorStore, (state) => state.canvasTheme)

  const {
    hydratedInitialData,
    registerExcalidrawApi,
    handleExcalidrawSceneChange,
    changeBoardCanvasTheme,
    commitBoardRename,
    triggerManualCloudSync,
    resolveConflictWithLocalDraft,
    resolveConflictWithCloudScene,
  } = useBoardSyncEngine(board, editorStore)

  return (
    <main className="flex h-dvh w-full flex-col overflow-hidden bg-background text-foreground">
      <BoardTopBar
        organizationName={board.organizationName}
        editorStore={editorStore}
        onRenameBoard={commitBoardRename}
        onChangeCanvasTheme={changeBoardCanvasTheme}
        onTriggerManualSync={triggerManualCloudSync}
      />

      <BoardConflictBanner
        editorStore={editorStore}
        onKeepLocalDraft={resolveConflictWithLocalDraft}
        onLoadCloudVersion={() => {
          void resolveConflictWithCloudScene()
        }}
      />

      <section
        aria-label="Sketchboard infinite canvas"
        className="relative flex min-h-0 flex-1"
      >
        {hydratedInitialData ? (
          <ExcalidrawStage
            canvasTheme={canvasTheme}
            initialData={hydratedInitialData}
            onRegisterApi={registerExcalidrawApi}
            onSceneChange={handleExcalidrawSceneChange}
          />
        ) : (
          <div className="flex size-full flex-1 items-center justify-center bg-paper">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Initializing canvas...
            </span>
          </div>
        )}
      </section>
    </main>
  )
}
