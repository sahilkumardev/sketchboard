"use client";

import "@excalidraw/excalidraw/index.css";
import "@/styles/excalidraw-theme.css";

import { Excalidraw, MainMenu, WelcomeScreen } from "@excalidraw/excalidraw";
import type {
  AppState,
  ExcalidrawImperativeAPI,
  ExcalidrawInitialDataState,
  ExcalidrawProps,
} from "@excalidraw/excalidraw/types";

import type { BoardMode, CanvasSurface } from "@/boards/lib/board-types";
import {
  getCanvasSurfaceStyle,
  getExcalidrawColorScheme,
} from "@/boards/lib/canvas-presets";
import type {
  ExcalidrawSceneElements,
  ExcalidrawSceneFiles,
} from "@/boards/lib/excalidraw-serialization";
import { LogoMark } from "@/components/ui/logo";

const EXCALIDRAW_UI_OPTIONS = {
  canvasActions: {
    saveToActiveFile: false,
    loadScene: true,
    export: { saveFileToDisk: true },
    toggleTheme: false,
  },
} as const;

interface ExcalidrawStageProps {
  boardName?: string;
  canvasTheme: CanvasSurface;
  boardMode: BoardMode;
  initialData: ExcalidrawInitialDataState;
  onRegisterApi: (api: ExcalidrawImperativeAPI) => void;
  onSceneChange: (
    elements: ExcalidrawSceneElements,
    appState: AppState,
    files: ExcalidrawSceneFiles,
  ) => void;
  renderTopRightUI: NonNullable<ExcalidrawProps["renderTopRightUI"]>;
  menuItems?: React.ReactNode;
  welcomeActions?: React.ReactNode;
}

function SketchBoardWelcomeLogo() {
  return (
    <div className="inline-flex items-center gap-3 font-sans text-foreground">
      <span
        aria-hidden="true"
        className="inline-flex items-center justify-center rounded-md border border-border-strong/60 bg-card p-2 text-foreground shadow-xs"
      >
        <LogoMark width={28} height={28} />
      </span>
      <span className="flex flex-col items-start leading-none">
        <span className="text-2xl font-semibold tracking-tight">Sketch</span>
        <span className="text-sm font-medium text-muted-foreground">Board</span>
      </span>
    </div>
  );
}

export default function ExcalidrawStage({
  boardName = "SketchBoard Canvas",
  canvasTheme,
  boardMode,
  initialData,
  onRegisterApi,
  onSceneChange,
  renderTopRightUI,
  menuItems,
  welcomeActions,
}: ExcalidrawStageProps) {
  return (
    <div
      data-board-mode={boardMode}
      style={getCanvasSurfaceStyle(canvasTheme, boardMode)}
      className="sketchboard-canvas relative size-full flex-1 overflow-hidden"
    >
      <Excalidraw
        name={boardName}
        excalidrawAPI={onRegisterApi}
        initialData={initialData}
        onChange={onSceneChange}
        theme={getExcalidrawColorScheme(boardMode)}
        UIOptions={EXCALIDRAW_UI_OPTIONS}
        renderTopRightUI={renderTopRightUI}
      >
        <MainMenu>
          <MainMenu.DefaultItems.LoadScene />
          <MainMenu.DefaultItems.Export />
          <MainMenu.DefaultItems.SaveAsImage />
          <MainMenu.DefaultItems.SearchMenu />
          <MainMenu.DefaultItems.Help />
          <MainMenu.DefaultItems.ClearCanvas />
          {menuItems ? (
            <>
              <MainMenu.Separator />
              {menuItems}
            </>
          ) : null}
          <MainMenu.Separator />
          <MainMenu.DefaultItems.ChangeCanvasBackground />
        </MainMenu>

        <WelcomeScreen>
          <WelcomeScreen.Hints.MenuHint />
          <WelcomeScreen.Hints.ToolbarHint />
          <WelcomeScreen.Hints.HelpHint />

          <WelcomeScreen.Center>
            <WelcomeScreen.Center.Logo>
              <SketchBoardWelcomeLogo />
            </WelcomeScreen.Center.Logo>
            <WelcomeScreen.Center.Heading>
              Infinite-canvas workspace for diagrams, architecture, and rough
              ideas.
            </WelcomeScreen.Center.Heading>
            <WelcomeScreen.Center.Menu>
              <WelcomeScreen.Center.MenuItemLoadScene />
              <WelcomeScreen.Center.MenuItemHelp />
              {welcomeActions}
            </WelcomeScreen.Center.Menu>
          </WelcomeScreen.Center>
        </WelcomeScreen>
      </Excalidraw>
    </div>
  );
}
