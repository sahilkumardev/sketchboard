"use client";

import { MainMenu, WelcomeScreen } from "@excalidraw/excalidraw";
import { ArrowLeft01Icon, Shield01Icon } from "@hugeicons/core-free-icons";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { useStore } from "zustand";

import { BoardConflictBanner } from "@/boards/components/board-conflict-banner";
import { BoardSettingsMenu } from "@/boards/components/board-settings-menu";
import { CanvasGithubLink } from "@/boards/components/canvas-github-link";
import ExcalidrawStage from "@/boards/components/excalidraw-stage";
import { useBoardSyncEngine } from "@/boards/hooks/use-board-sync-engine";
import { useCanvasShortcuts } from "@/boards/hooks/use-canvas-shortcuts";
import {
  type BoardEditorData,
  WORKSPACE_ROOT_PATH,
} from "@/boards/lib/board-types";
import { createBoardEditorStore } from "@/boards/store/board-editor-store";
import { Icon } from "@/components/ui/icon";
import { SplitLoadingMark } from "@/components/ui/status";
import { HugeiconsLibraryMenu } from "@/icons/components/hugeicons-library-menu";

export default function BoardEditorClient({
  board,
}: {
  board: BoardEditorData;
}) {
  const router = useRouter();
  const [editorStore] = useState(() => createBoardEditorStore(board));
  const boardTitle = useStore(editorStore, (state) => state.boardTitle);
  const canvasTheme = useStore(editorStore, (state) => state.canvasTheme);
  const boardMode = useStore(editorStore, (state) => state.boardMode);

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
  } = useBoardSyncEngine(board, editorStore);

  const renderTopRightSettingsMenu = useCallback(
    () => (
      <div className="flex items-center gap-2">
        <CanvasGithubLink />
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
      boardMode,
      changeBoardCanvasTheme,
      changeBoardMode,
      commitBoardRename,
      editorStore,
      getExcalidrawApi,
      triggerManualCloudSync,
    ],
  );

  useCanvasShortcuts({
    boardMode,
    canvasTheme,
    onChangeBoardMode: changeBoardMode,
    onChangeCanvasTheme: changeBoardCanvasTheme,
  });

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-background text-foreground">
      <h1 className="sr-only">{boardTitle}</h1>
      <section
        aria-label={`${boardTitle} canvas`}
        className="relative flex size-full"
      >
        {hydratedInitialData ? (
          <ExcalidrawStage
            boardName={boardTitle}
            canvasTheme={canvasTheme}
            boardMode={boardMode}
            initialData={hydratedInitialData}
            onRegisterApi={registerExcalidrawApi}
            onSceneChange={handleExcalidrawSceneChange}
            renderTopRightUI={renderTopRightSettingsMenu}
            menuItems={
              <MainMenu.Group title="SketchBoard">
                <MainMenu.Item
                  icon={
                    <Icon icon={ArrowLeft01Icon} size={16} strokeWidth={1.75} />
                  }
                  onSelect={() => {
                    router.push(WORKSPACE_ROOT_PATH);
                  }}
                >
                  All boards ({board.organizationName})
                </MainMenu.Item>
                <MainMenu.Item
                  icon={
                    <Icon icon={Shield01Icon} size={16} strokeWidth={1.75} />
                  }
                  onSelect={() => {
                    router.push("/privacy");
                  }}
                >
                  Privacy
                </MainMenu.Item>
              </MainMenu.Group>
            }
            welcomeActions={
              <WelcomeScreen.Center.MenuItem
                icon={
                  <Icon icon={ArrowLeft01Icon} size={16} strokeWidth={1.75} />
                }
                onSelect={() => {
                  router.push(WORKSPACE_ROOT_PATH);
                }}
              >
                Back to {board.organizationName}
              </WelcomeScreen.Center.MenuItem>
            }
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-4 bg-background">
            <progress aria-label="Initializing canvas" className="sr-only" />
            <SplitLoadingMark className="size-12 sm:size-14" />
            <p className="font-mono text-xs text-muted-foreground">
              Initializing canvas…
            </p>
          </div>
        )}
      </section>

      <BoardConflictBanner
        editorStore={editorStore}
        onKeepLocalDraft={resolveConflictWithLocalDraft}
        onLoadCloudVersion={() => {
          void resolveConflictWithCloudScene();
        }}
      />
    </main>
  );
}
