"use client";

import { MainMenu, WelcomeScreen } from "@excalidraw/excalidraw";
import {
  FlowConnectionIcon,
  Flowchart01Icon,
  HierarchySquare01Icon,
  Layers01Icon,
  LayoutTemplateIcon,
  LogInIcon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { useStore } from "zustand";

import { CanvasGithubLink } from "@/boards/components/canvas-github-link";
import ExcalidrawStage from "@/boards/components/excalidraw-stage";
import { GuestSettingsMenu } from "@/boards/components/guest-settings-menu";
import { SaveGuestBoardDialog } from "@/boards/components/save-guest-board-dialog";
import { useCanvasShortcuts } from "@/boards/hooks/use-canvas-shortcuts";
import { useGuestCanvasEngine } from "@/boards/hooks/use-guest-canvas-engine";
import { WORKSPACE_ROOT_PATH } from "@/boards/lib/board-types";
import { createGuestEditorStore } from "@/boards/store/guest-editor-store";
import { Icon, type IconType } from "@/components/ui/icon";
import { SplitLoadingMark } from "@/components/ui/status";
import type { SketchPreset } from "@/generated/client";
import { HugeiconsLibraryMenu } from "@/icons/components/hugeicons-library-menu";

const STARTER_TEMPLATE_ITEMS: readonly {
  preset: Exclude<SketchPreset, "BLANK">;
  label: string;
  icon: IconType;
}[] = [
  { preset: "WIREFRAME", label: "Wireframe", icon: LayoutTemplateIcon },
  {
    preset: "ARCHITECTURE",
    label: "Architecture",
    icon: HierarchySquare01Icon,
  },
  { preset: "FLOWCHART", label: "Flowchart", icon: Flowchart01Icon },
  { preset: "MINDMAP", label: "Mind map", icon: FlowConnectionIcon },
] as const;

interface GuestEditorClientProps {
  isAuthenticated: boolean;
  shouldPromptImport: boolean;
}

export default function GuestEditorClient({
  isAuthenticated,
  shouldPromptImport,
}: GuestEditorClientProps) {
  const router = useRouter();
  const [editorStore] = useState(() => createGuestEditorStore());
  const canvasTheme = useStore(editorStore, (state) => state.canvasTheme);
  const boardMode = useStore(editorStore, (state) => state.boardMode);

  const {
    hydratedInitialData,
    registerExcalidrawApi,
    handleExcalidrawSceneChange,
    changeGuestCanvasTheme,
    getExcalidrawApi,
    changeGuestBoardMode,
    clearGuestCanvas,
    insertStarterPreset,
    startSignInFlow,
    promoteGuestBoardToWorkspace,
  } = useGuestCanvasEngine({
    isAuthenticated,
    shouldPromptImport,
    editorStore,
  });

  const renderTopRightMenu = useCallback(
    () => (
      <div className="flex items-center gap-2">
        <CanvasGithubLink />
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
            void clearGuestCanvas();
          }}
          onStartSignInFlow={() => {
            void startSignInFlow();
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
    ],
  );

  useCanvasShortcuts({
    boardMode,
    canvasTheme,
    onChangeBoardMode: changeGuestBoardMode,
    onChangeCanvasTheme: changeGuestCanvasTheme,
  });

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-background text-foreground">
      <h1 className="sr-only">SketchBoard canvas</h1>
      <section
        aria-label="SketchBoard canvas"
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
            menuItems={
              <>
                <MainMenu.Group title="Templates">
                  {STARTER_TEMPLATE_ITEMS.map((template) => (
                    <MainMenu.Item
                      key={template.preset}
                      icon={
                        <Icon
                          icon={template.icon}
                          size={16}
                          strokeWidth={1.75}
                        />
                      }
                      onSelect={() => {
                        insertStarterPreset(template.preset);
                      }}
                    >
                      {template.label}
                    </MainMenu.Item>
                  ))}
                </MainMenu.Group>
                <MainMenu.Group title="SketchBoard">
                  <MainMenu.Item
                    icon={
                      <Icon
                        icon={isAuthenticated ? Layers01Icon : LogInIcon}
                        size={16}
                        strokeWidth={1.75}
                      />
                    }
                    onSelect={() => {
                      if (isAuthenticated) {
                        router.push(WORKSPACE_ROOT_PATH);
                      } else {
                        void startSignInFlow();
                      }
                    }}
                  >
                    {isAuthenticated ? "Workspace boards" : "Sign in"}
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
              </>
            }
            welcomeActions={
              <>
                <WelcomeScreen.Center.MenuItem
                  icon={
                    <Icon
                      icon={LayoutTemplateIcon}
                      size={16}
                      strokeWidth={1.75}
                    />
                  }
                  onSelect={() => {
                    insertStarterPreset("WIREFRAME");
                  }}
                >
                  Create wireframe
                </WelcomeScreen.Center.MenuItem>
                <WelcomeScreen.Center.MenuItem
                  icon={
                    <Icon
                      icon={isAuthenticated ? Layers01Icon : LogInIcon}
                      size={16}
                      strokeWidth={1.75}
                    />
                  }
                  onSelect={() => {
                    if (isAuthenticated) {
                      router.push(WORKSPACE_ROOT_PATH);
                    } else {
                      void startSignInFlow();
                    }
                  }}
                >
                  {isAuthenticated
                    ? "Open workspace boards"
                    : "Sign in to SketchBoard"}
                </WelcomeScreen.Center.MenuItem>
              </>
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

      <SaveGuestBoardDialog
        editorStore={editorStore}
        onConfirmSave={(boardTitle) => {
          void promoteGuestBoardToWorkspace(boardTitle);
        }}
      />
    </main>
  );
}
