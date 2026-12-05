"use client";

import "@excalidraw/excalidraw/index.css";

import {
  Excalidraw,
  getNonDeletedElements,
  MainMenu,
  serializeAsJSON,
  THEME,
  WelcomeScreen,
} from "@excalidraw/excalidraw";
import type { OrderedExcalidrawElement } from "@excalidraw/excalidraw/element/types";
import type {
  AppState,
  BinaryFiles,
  ExcalidrawInitialDataState,
} from "@excalidraw/excalidraw/types";
import {
  Layers01Icon,
  LogInIcon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import * as React from "react";

import { authClient } from "@/auth/lib/auth-client";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo";

const HOME_CANVAS_STORAGE_KEY = "sketchboard:home-canvas:v1";
const SAVE_DEBOUNCE_MS = 350;

interface SceneSnapshot {
  elements: readonly OrderedExcalidrawElement[];
  appState: AppState;
  files: BinaryFiles;
}

function loadSavedScene(): ExcalidrawInitialDataState | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(HOME_CANVAS_STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as {
      elements?: ExcalidrawInitialDataState["elements"];
      appState?: Record<string, unknown> | null;
      files?: BinaryFiles;
    } | null;

    if (!parsed || !Array.isArray(parsed.elements)) {
      return null;
    }

    if (parsed.elements.length === 0) {
      return null;
    }

    const rawAppState = parsed.appState ?? {};
    const { theme: _ignoredTheme, ...restAppState } = rawAppState;

    return {
      elements: parsed.elements,
      appState: {
        ...(restAppState as ExcalidrawInitialDataState["appState"]),
        collaborators: new Map(),
      },
      files: parsed.files,
    };
  } catch {
    return null;
  }
}

function persistSceneSnapshot(snapshot: SceneSnapshot): void {
  if (typeof window === "undefined") {
    return;
  }

  const nonDeleted = getNonDeletedElements(snapshot.elements);
  const hasFiles = Object.keys(snapshot.files).length > 0;

  try {
    if (nonDeleted.length === 0 && !hasFiles) {
      window.localStorage.removeItem(HOME_CANVAS_STORAGE_KEY);
      return;
    }

    const serialized = serializeAsJSON(
      snapshot.elements,
      snapshot.appState,
      snapshot.files,
      "local",
    );
    window.localStorage.setItem(HOME_CANVAS_STORAGE_KEY, serialized);
  } catch {
    // If embedded image files exceed localStorage quota, keep vector elements.
    try {
      const fallbackSerialized = serializeAsJSON(
        snapshot.elements,
        snapshot.appState,
        {},
        "local",
      );
      window.localStorage.setItem(HOME_CANVAS_STORAGE_KEY, fallbackSerialized);
    } catch {
      // Ignore storage errors in restricted/private browsing contexts.
    }
  }
}

function SketchBoardWelcomeMark() {
  return (
    <div className="sketchboard-welcome-logo">
      <span className="sketchboard-welcome-logo-mark" aria-hidden="true">
        <LogoMark width={28} height={28} />
      </span>
      <span className="sketchboard-welcome-logo-wordmark">
        <span className="sketchboard-welcome-logo-title">Sketch</span>
        <span className="sketchboard-welcome-logo-sub">Board</span>
      </span>
    </div>
  );
}

export function ExcalidrawCanvas() {
  const router = useRouter();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { data: session, isPending } = authClient.useSession();

  const pendingSnapshotRef = React.useRef<SceneSnapshot | null>(null);
  const saveTimerRef = React.useRef<number | null>(null);

  const flushPendingSave = React.useCallback(() => {
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }

    if (pendingSnapshotRef.current) {
      persistSceneSnapshot(pendingSnapshotRef.current);
      pendingSnapshotRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    window.addEventListener("pagehide", flushPendingSave);

    return () => {
      window.removeEventListener("pagehide", flushPendingSave);
      flushPendingSave();
    };
  }, [flushPendingSave]);

  const handleChange = React.useCallback(
    (
      elements: readonly OrderedExcalidrawElement[],
      appState: AppState,
      files: BinaryFiles,
    ) => {
      pendingSnapshotRef.current = { elements, appState, files };

      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }

      saveTimerRef.current = window.setTimeout(() => {
        saveTimerRef.current = null;
        if (pendingSnapshotRef.current) {
          persistSceneSnapshot(pendingSnapshotRef.current);
          pendingSnapshotRef.current = null;
        }
      }, SAVE_DEBOUNCE_MS);
    },
    [],
  );

  const isSignedIn = Boolean(session?.user);

  const renderTopRightUI = React.useCallback(
    (isMobile: boolean) => {
      if (isPending) {
        return (
          <span aria-hidden="true" className="sketchboard-top-right-skeleton" />
        );
      }

      if (isSignedIn) {
        return (
          <Link href="/organization" className="sketchboard-top-right-action">
            <Icon icon={Layers01Icon} size={16} strokeWidth={2} />
            <span className="sketchboard-top-right-label">
              {isMobile ? "Boards" : "Workspace"}
            </span>
          </Link>
        );
      }

      return (
        <Link href="/auth" className="sketchboard-top-right-action">
          <Icon icon={LogInIcon} size={16} strokeWidth={2} />
          <span className="sketchboard-top-right-label">Sign in</span>
        </Link>
      );
    },
    [isPending, isSignedIn],
  );

  const excalidrawTheme = resolvedTheme === "dark" ? THEME.DARK : THEME.LIGHT;
  const themeChoice: "light" | "dark" | "system" =
    theme === "light" || theme === "dark" ? theme : "system";

  return (
    <div className="h-dvh w-full">
      <Excalidraw
        name="SketchBoard Canvas"
        initialData={loadSavedScene}
        theme={excalidrawTheme}
        onChange={handleChange}
        renderTopRightUI={renderTopRightUI}
        UIOptions={{
          canvasActions: {
            toggleTheme: true,
          },
        }}
      >
        <MainMenu>
          <MainMenu.DefaultItems.LoadScene />
          <MainMenu.DefaultItems.SaveToActiveFile />
          <MainMenu.DefaultItems.Export />
          <MainMenu.DefaultItems.SaveAsImage />
          <MainMenu.DefaultItems.SearchMenu />
          <MainMenu.DefaultItems.Help />
          <MainMenu.DefaultItems.ClearCanvas />

          <MainMenu.Separator />

          <MainMenu.Group title="SketchBoard">
            <MainMenu.Item
              icon={
                <Icon
                  icon={isSignedIn ? Layers01Icon : LogInIcon}
                  size={16}
                  strokeWidth={1.75}
                />
              }
              onSelect={() => {
                router.push(isSignedIn ? "/organization" : "/auth");
              }}
            >
              {isSignedIn ? "Workspace boards" : "Sign in"}
            </MainMenu.Item>
            <MainMenu.Item
              icon={<Icon icon={Shield01Icon} size={16} strokeWidth={1.75} />}
              onSelect={() => {
                router.push("/privacy");
              }}
            >
              Privacy
            </MainMenu.Item>
          </MainMenu.Group>

          <MainMenu.Separator />

          <MainMenu.DefaultItems.ToggleTheme
            allowSystemTheme
            theme={themeChoice}
            onSelect={(nextTheme) => {
              setTheme(nextTheme);
            }}
          />
          <MainMenu.DefaultItems.ChangeCanvasBackground />
        </MainMenu>

        <WelcomeScreen>
          <WelcomeScreen.Hints.MenuHint />
          <WelcomeScreen.Hints.ToolbarHint />
          <WelcomeScreen.Hints.HelpHint />

          <WelcomeScreen.Center>
            <WelcomeScreen.Center.Logo>
              <SketchBoardWelcomeMark />
            </WelcomeScreen.Center.Logo>
            <WelcomeScreen.Center.Heading>
              Infinite-canvas workspace for diagrams, architecture, and rough
              ideas.
            </WelcomeScreen.Center.Heading>
            <WelcomeScreen.Center.Menu>
              <WelcomeScreen.Center.MenuItemLoadScene />
              <WelcomeScreen.Center.MenuItemHelp />
              <WelcomeScreen.Center.MenuItem
                icon={
                  <Icon
                    icon={isSignedIn ? Layers01Icon : LogInIcon}
                    size={16}
                    strokeWidth={1.75}
                  />
                }
                onSelect={() => {
                  router.push(isSignedIn ? "/organization" : "/auth");
                }}
              >
                {isSignedIn
                  ? "Open workspace boards"
                  : "Sign in to SketchBoard"}
              </WelcomeScreen.Center.MenuItem>
            </WelcomeScreen.Center.Menu>
          </WelcomeScreen.Center>
        </WelcomeScreen>
      </Excalidraw>
    </div>
  );
}
