"use client";

import { CaptureUpdateAction, getSceneVersion } from "@excalidraw/excalidraw";
import type {
  AppState,
  BinaryFiles,
  ExcalidrawImperativeAPI,
  ExcalidrawInitialDataState,
} from "@excalidraw/excalidraw/types";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState } from "react";

import { createBoardAction } from "@/boards/lib/board-actions";
import {
  BOARD_TITLE_MAX_LENGTH,
  type BoardMode,
  buildBoardHref,
  type CanvasSurface,
  DEFAULT_BOARD_TITLE,
} from "@/boards/lib/board-types";
import {
  buildBoardSceneFingerprint,
  buildDefaultCanvasSceneSettings,
  type CanvasSceneSettings,
  extractReferencedImageFileIds,
  LOCAL_SAVE_DEBOUNCE_MS,
  type LocalBoardDraftRecord,
  type PersistBoardSceneRequest,
  type PersistBoardSceneResponse,
  type PersistedCanvasElement,
  parsePersistedCanvasElements,
} from "@/boards/lib/canvas-scene-types";
import {
  type ExcalidrawSceneElements,
  type ExcalidrawSceneFiles,
  extractPersistableSceneSettings,
  insertStarterPresetIntoExcalidraw,
  restorePersistedElementsForExcalidraw,
  serializeActiveElementsForStorage,
  toCachedBoardFile,
  toExcalidrawBinaryFileData,
} from "@/boards/lib/excalidraw-serialization";
import {
  deleteLocalBoardDraft,
  readLocalBoardDraft,
  writeLocalBoardDraft,
} from "@/boards/lib/local-board-storage";
import type { GuestEditorStore } from "@/boards/store/guest-editor-store";
import { uploadBoardFile } from "@/cloudinary/client/board-file-api";
import {
  type CachedBoardFile,
  convertDataUrlToBlob,
  MAX_BOARD_FILE_BYTES,
  MAX_CONCURRENT_FILE_UPLOADS,
  MAX_FILES_PER_BOARD,
} from "@/cloudinary/lib/constants";
import {
  pruneStaleLocalBoardFiles,
  readLocalBoardFile,
  readMultipleLocalBoardFiles,
  writeLocalBoardFile,
} from "@/cloudinary/lib/local-file-cache";
import type { SketchPreset } from "@/generated/client";

const GUEST_BOARD_ID = "guest-local";
const GUEST_IMPORT_RETURN_URL = "/?importGuest=1";
const LEGACY_HOME_CANVAS_STORAGE_KEY = "sketchboard:home-canvas:v1";

interface MutableGuestSnapshot {
  elements: PersistedCanvasElement[];
  settings: CanvasSceneSettings;
  canvasTheme: CanvasSurface;
  boardMode: BoardMode;
  sceneVersion: number;
  fingerprint: string;
}

function readLegacyLocalStorageElements(): PersistedCanvasElement[] | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(LEGACY_HOME_CANVAS_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as { elements?: unknown } | null;
    const elements = parsePersistedCanvasElements(parsed?.elements);
    window.localStorage.removeItem(LEGACY_HOME_CANVAS_STORAGE_KEY);
    return elements.length > 0 ? elements : null;
  } catch {
    return null;
  }
}

export function useGuestCanvasEngine(params: {
  isAuthenticated: boolean;
  shouldPromptImport: boolean;
  editorStore: GuestEditorStore;
}) {
  const { isAuthenticated, shouldPromptImport, editorStore } = params;
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const [hydratedInitialData, setHydratedInitialData] =
    useState<ExcalidrawInitialDataState | null>(null);

  const excalidrawApiRef = useRef<ExcalidrawImperativeAPI | null>(null);
  const latestSnapshotRef = useRef<MutableGuestSnapshot | null>(null);
  const localSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isApplyingInternalResetRef = useRef<boolean>(false);
  const cachedLocalFileIdsRef = useRef<Set<string>>(new Set());
  const inMemoryFilesRef = useRef(new Map<string, CachedBoardFile>());
  const initialThemeModeRef = useRef<BoardMode>(
    resolvedTheme === "dark" ? "DARK" : "LIGHT",
  );

  const clearScheduledLocalSave = useCallback(() => {
    if (localSaveTimerRef.current !== null) {
      clearTimeout(localSaveTimerRef.current);
      localSaveTimerRef.current = null;
    }
  }, []);

  const persistGuestSnapshot = useCallback(
    async (snapshot: MutableGuestSnapshot) => {
      const record: LocalBoardDraftRecord = {
        boardId: GUEST_BOARD_ID,
        boardTitle: DEFAULT_BOARD_TITLE,
        canvasTheme: snapshot.canvasTheme,
        boardMode: snapshot.boardMode,
        elements: snapshot.elements,
        settings: snapshot.settings,
        baseVersion: 1,
        isDirty: snapshot.elements.length > 0,
        localUpdatedAt: new Date().toISOString(),
      };
      await writeLocalBoardDraft(record);
      editorStore
        .getState()
        .markLocalSaveCompleted(snapshot.elements.length > 0);
    },
    [editorStore],
  );

  const scheduleGuestLocalSave = useCallback(
    (nextSnapshot: MutableGuestSnapshot) => {
      latestSnapshotRef.current = nextSnapshot;
      editorStore
        .getState()
        .markLocalSavePending(nextSnapshot.elements.length > 0);

      clearScheduledLocalSave();
      localSaveTimerRef.current = setTimeout(() => {
        localSaveTimerRef.current = null;
        const current = latestSnapshotRef.current;
        if (current) {
          void persistGuestSnapshot(current);
        }
      }, LOCAL_SAVE_DEBOUNCE_MS);
    },
    [clearScheduledLocalSave, editorStore, persistGuestSnapshot],
  );

  useEffect(() => {
    let isCancelled = false;

    async function hydrateGuestCanvas() {
      const localDraft = await readLocalBoardDraft(GUEST_BOARD_ID);
      if (isCancelled) {
        return;
      }

      const legacyElements =
        localDraft === null ? readLegacyLocalStorageElements() : null;

      const chosenSurface: CanvasSurface = localDraft?.canvasTheme ?? "DOT";
      const chosenMode: BoardMode =
        localDraft?.boardMode ?? initialThemeModeRef.current;
      const chosenSettings =
        localDraft?.settings ??
        buildDefaultCanvasSceneSettings(chosenSurface, chosenMode);
      const chosenPersistedElements =
        localDraft?.elements ?? legacyElements ?? [];
      const chosenElements = restorePersistedElementsForExcalidraw(
        chosenPersistedElements,
      );

      const referencedFileIds = extractReferencedImageFileIds(
        chosenPersistedElements,
      );
      const localCachedFiles = await readMultipleLocalBoardFiles(
        GUEST_BOARD_ID,
        referencedFileIds,
      );

      if (isCancelled) {
        return;
      }

      const initialFiles: BinaryFiles = {};
      for (const [fileId, cachedFile] of localCachedFiles) {
        cachedLocalFileIdsRef.current.add(fileId);
        inMemoryFilesRef.current.set(fileId, cachedFile);
        initialFiles[fileId] = toExcalidrawBinaryFileData(cachedFile);
      }

      void pruneStaleLocalBoardFiles(
        GUEST_BOARD_ID,
        new Set(referencedFileIds),
      );

      const initialSceneVersion = getSceneVersion(chosenElements);
      const initialFingerprint = buildBoardSceneFingerprint({
        sceneVersion: initialSceneVersion,
        boardTitle: DEFAULT_BOARD_TITLE,
        canvasTheme: chosenSurface,
        boardMode: chosenMode,
        settings: chosenSettings,
      });

      const snapshot: MutableGuestSnapshot = {
        elements: chosenPersistedElements,
        settings: chosenSettings,
        canvasTheme: chosenSurface,
        boardMode: chosenMode,
        sceneVersion: initialSceneVersion,
        fingerprint: initialFingerprint,
      };
      latestSnapshotRef.current = snapshot;

      if (legacyElements !== null) {
        void persistGuestSnapshot(snapshot);
      }

      const hasElements = chosenPersistedElements.length > 0;
      const shouldOpenPromptOnLoad =
        isAuthenticated && shouldPromptImport && hasElements;

      if (shouldPromptImport && typeof window !== "undefined") {
        window.history.replaceState(null, "", "/");
      }

      editorStore.getState().hydrateGuestState({
        canvasTheme: chosenSurface,
        boardMode: chosenMode,
        hasElements,
        openSaveDialog: shouldOpenPromptOnLoad,
      });

      setHydratedInitialData({
        elements: chosenElements,
        files: initialFiles,
        appState: {
          viewBackgroundColor: chosenSettings.viewBackgroundColor,
          gridModeEnabled: chosenSettings.gridModeEnabled,
          zenModeEnabled: chosenSettings.zenModeEnabled,
          scrollX: chosenSettings.scrollX,
          scrollY: chosenSettings.scrollY,
        },
        scrollToContent:
          chosenElements.length > 0 &&
          chosenSettings.scrollX === 0 &&
          chosenSettings.scrollY === 0,
      });
    }

    void hydrateGuestCanvas();

    return () => {
      isCancelled = true;
    };
  }, [editorStore, isAuthenticated, persistGuestSnapshot, shouldPromptImport]);

  useEffect(() => {
    function flushPendingGuestDraft() {
      const currentSnapshot = latestSnapshotRef.current;
      if (!currentSnapshot || localSaveTimerRef.current === null) {
        return;
      }

      clearScheduledLocalSave();
      void persistGuestSnapshot(currentSnapshot);
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") {
        flushPendingGuestDraft();
      }
    }

    window.addEventListener("pagehide", flushPendingGuestDraft);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearScheduledLocalSave();
      window.removeEventListener("pagehide", flushPendingGuestDraft);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [clearScheduledLocalSave, persistGuestSnapshot]);

  const getExcalidrawApi = useCallback(() => excalidrawApiRef.current, []);

  const registerExcalidrawApi = useCallback((api: ExcalidrawImperativeAPI) => {
    excalidrawApiRef.current = api;
  }, []);

  const handleExcalidrawSceneChange = useCallback(
    (
      elements: ExcalidrawSceneElements,
      appState: AppState,
      files: ExcalidrawSceneFiles,
    ) => {
      if (isApplyingInternalResetRef.current) {
        return;
      }

      for (const fileEntry of Object.values(files)) {
        const cachedFile = toCachedBoardFile(fileEntry);
        if (!cachedFile) {
          continue;
        }

        if (!cachedLocalFileIdsRef.current.has(cachedFile.id)) {
          cachedLocalFileIdsRef.current.add(cachedFile.id);
          inMemoryFilesRef.current.set(cachedFile.id, cachedFile);
          void writeLocalBoardFile(GUEST_BOARD_ID, cachedFile);
        }
      }

      const previousSnapshot = latestSnapshotRef.current;
      const { canvasTheme, boardMode } = editorStore.getState();
      const nextSettings = extractPersistableSceneSettings(
        appState,
        canvasTheme,
        boardMode,
      );
      const nextSceneVersion = getSceneVersion(elements);
      const nextFingerprint = buildBoardSceneFingerprint({
        sceneVersion: nextSceneVersion,
        boardTitle: DEFAULT_BOARD_TITLE,
        canvasTheme,
        boardMode,
        settings: nextSettings,
      });

      if (
        previousSnapshot &&
        nextFingerprint === previousSnapshot.fingerprint
      ) {
        previousSnapshot.settings = nextSettings;
        return;
      }

      scheduleGuestLocalSave({
        elements: serializeActiveElementsForStorage(elements),
        settings: nextSettings,
        canvasTheme,
        boardMode,
        sceneVersion: nextSceneVersion,
        fingerprint: nextFingerprint,
      });
    },
    [editorStore, scheduleGuestLocalSave],
  );

  const changeGuestCanvasTheme = useCallback(
    (nextSurface: CanvasSurface) => {
      const currentSnapshot = latestSnapshotRef.current;
      if (!currentSnapshot || currentSnapshot.canvasTheme === nextSurface) {
        return;
      }

      editorStore.getState().setCanvasTheme(nextSurface);

      const nextSettings: CanvasSceneSettings = {
        ...currentSnapshot.settings,
        theme: nextSurface,
        viewBackgroundColor: "transparent",
      };

      excalidrawApiRef.current?.updateScene({
        appState: {
          viewBackgroundColor: "transparent",
        },
        captureUpdate: CaptureUpdateAction.NEVER,
      });

      scheduleGuestLocalSave({
        ...currentSnapshot,
        canvasTheme: nextSurface,
        settings: nextSettings,
        fingerprint: buildBoardSceneFingerprint({
          sceneVersion: currentSnapshot.sceneVersion,
          boardTitle: DEFAULT_BOARD_TITLE,
          canvasTheme: nextSurface,
          boardMode: currentSnapshot.boardMode,
          settings: nextSettings,
        }),
      });
    },
    [editorStore, scheduleGuestLocalSave],
  );

  const changeGuestBoardMode = useCallback(
    (nextMode: BoardMode) => {
      const currentSnapshot = latestSnapshotRef.current;
      if (!currentSnapshot || currentSnapshot.boardMode === nextMode) {
        return;
      }

      editorStore.getState().setBoardMode(nextMode);
      if (nextMode === "LIGHT") {
        setTheme("light");
      } else if (nextMode === "DARK") {
        setTheme("dark");
      }

      const nextSettings: CanvasSceneSettings = {
        ...currentSnapshot.settings,
        boardMode: nextMode,
        viewBackgroundColor: "transparent",
      };

      excalidrawApiRef.current?.updateScene({
        appState: {
          viewBackgroundColor: "transparent",
        },
        captureUpdate: CaptureUpdateAction.NEVER,
      });

      scheduleGuestLocalSave({
        ...currentSnapshot,
        boardMode: nextMode,
        settings: nextSettings,
        fingerprint: buildBoardSceneFingerprint({
          sceneVersion: currentSnapshot.sceneVersion,
          boardTitle: DEFAULT_BOARD_TITLE,
          canvasTheme: currentSnapshot.canvasTheme,
          boardMode: nextMode,
          settings: nextSettings,
        }),
      });
    },
    [editorStore, scheduleGuestLocalSave, setTheme],
  );

  const clearGuestCanvas = useCallback(async () => {
    const currentSnapshot = latestSnapshotRef.current;
    const { canvasTheme, boardMode } = editorStore.getState();

    clearScheduledLocalSave();
    isApplyingInternalResetRef.current = true;

    try {
      const resetSettings = buildDefaultCanvasSceneSettings(
        canvasTheme,
        boardMode,
      );

      excalidrawApiRef.current?.updateScene({
        elements: [],
        appState: {
          viewBackgroundColor: "transparent",
          gridModeEnabled: false,
          zenModeEnabled: false,
        },
        captureUpdate: CaptureUpdateAction.NEVER,
      });

      const resetFingerprint = buildBoardSceneFingerprint({
        sceneVersion: 0,
        boardTitle: DEFAULT_BOARD_TITLE,
        canvasTheme,
        boardMode,
        settings: resetSettings,
      });

      const emptySnapshot: MutableGuestSnapshot = {
        elements: [],
        settings: resetSettings,
        canvasTheme,
        boardMode,
        sceneVersion: 0,
        fingerprint: resetFingerprint,
      };

      latestSnapshotRef.current = emptySnapshot;
      cachedLocalFileIdsRef.current.clear();
      inMemoryFilesRef.current.clear();

      if (currentSnapshot && currentSnapshot.elements.length > 0) {
        await Promise.all([
          persistGuestSnapshot(emptySnapshot),
          pruneStaleLocalBoardFiles(GUEST_BOARD_ID, new Set()),
        ]);
      } else {
        editorStore.getState().markLocalSaveCompleted(false);
      }
    } finally {
      isApplyingInternalResetRef.current = false;
    }
  }, [clearScheduledLocalSave, editorStore, persistGuestSnapshot]);

  const startSignInFlow = useCallback(async () => {
    const currentSnapshot = latestSnapshotRef.current;
    if (currentSnapshot) {
      clearScheduledLocalSave();
      await persistGuestSnapshot(currentSnapshot);
    }

    router.push(
      `/auth?callbackURL=${encodeURIComponent(GUEST_IMPORT_RETURN_URL)}`,
    );
  }, [clearScheduledLocalSave, persistGuestSnapshot, router]);

  const insertStarterPreset = useCallback(
    (preset: Exclude<SketchPreset, "BLANK">) => {
      const api = excalidrawApiRef.current;
      if (!api) {
        return;
      }

      insertStarterPresetIntoExcalidraw({ api, preset });
    },
    [],
  );

  const promoteGuestBoardToWorkspace = useCallback(
    async (rawBoardTitle: string) => {
      const snapshot = latestSnapshotRef.current;
      if (!snapshot || snapshot.elements.length === 0) {
        editorStore
          .getState()
          .markHandoffFailed("Draw something on the canvas before saving.");
        return;
      }

      if (typeof navigator !== "undefined" && !navigator.onLine) {
        editorStore
          .getState()
          .markHandoffFailed(
            "You are offline. Reconnect to save this board to your workspace.",
          );
        return;
      }

      const normalizedBoardTitle =
        rawBoardTitle.trim().slice(0, BOARD_TITLE_MAX_LENGTH) ||
        DEFAULT_BOARD_TITLE;

      editorStore.getState().markHandoffStarted();

      try {
        clearScheduledLocalSave();
        await persistGuestSnapshot(snapshot);

        const activeFileIds = extractReferencedImageFileIds(snapshot.elements);
        if (activeFileIds.length > MAX_FILES_PER_BOARD) {
          editorStore
            .getState()
            .markHandoffFailed(
              `Board exceeds the ${MAX_FILES_PER_BOARD}-image workspace limit.`,
            );
          return;
        }

        const filesToUpload: CachedBoardFile[] = [];
        for (const fileId of activeFileIds) {
          const cachedFile =
            inMemoryFilesRef.current.get(fileId) ??
            (await readLocalBoardFile(GUEST_BOARD_ID, fileId));

          if (!cachedFile) {
            continue;
          }

          const blob = convertDataUrlToBlob(
            cachedFile.dataURL,
            cachedFile.mimeType,
          );
          if (!blob || blob.size > MAX_BOARD_FILE_BYTES) {
            editorStore
              .getState()
              .markHandoffFailed(
                "One of your pasted images exceeds the 5 MB cloud upload limit.",
              );
            return;
          }

          filesToUpload.push(cachedFile);
        }

        const createResult = await createBoardAction({
          title: normalizedBoardTitle,
          canvasTheme:
            snapshot.boardMode === "GREEN"
              ? "CHALKBOARD"
              : snapshot.canvasTheme,
          sketchPreset: "BLANK",
        });

        if (!createResult.ok) {
          editorStore.getState().markHandoffFailed(createResult.error);
          return;
        }

        const createdBoardId = createResult.boardId;

        for (
          let offset = 0;
          offset < filesToUpload.length;
          offset += MAX_CONCURRENT_FILE_UPLOADS
        ) {
          const batch = filesToUpload.slice(
            offset,
            offset + MAX_CONCURRENT_FILE_UPLOADS,
          );

          const uploadOutcomes = await Promise.all(
            batch.map((file) =>
              uploadBoardFile({
                boardId: createdBoardId,
                file,
              }),
            ),
          );

          const failedUpload = uploadOutcomes.find((outcome) => !outcome.ok);
          if (failedUpload && !failedUpload.ok) {
            editorStore.getState().markHandoffFailed(failedUpload.error);
            return;
          }
        }

        const sceneRequest: PersistBoardSceneRequest = {
          elements: snapshot.elements,
          settings: snapshot.settings,
          canvasTheme: snapshot.canvasTheme,
          boardMode: snapshot.boardMode,
          boardTitle: normalizedBoardTitle,
          baseVersion: 1,
          forceOverwrite: false,
        };

        const sceneResponse = await fetch(
          `/api/boards/${encodeURIComponent(createdBoardId)}/scene`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(sceneRequest),
          },
        );

        if (sceneResponse.status === 401) {
          router.push(
            `/auth?callbackURL=${encodeURIComponent(GUEST_IMPORT_RETURN_URL)}`,
          );
          return;
        }

        const sceneResult =
          (await sceneResponse.json()) as PersistBoardSceneResponse;

        if (!sceneResult.ok) {
          const errorMessage =
            sceneResult.code === "VERSION_CONFLICT"
              ? "Board version conflict while saving. Please retry."
              : sceneResult.error;
          editorStore.getState().markHandoffFailed(errorMessage);
          return;
        }

        await Promise.all([
          deleteLocalBoardDraft(GUEST_BOARD_ID),
          pruneStaleLocalBoardFiles(GUEST_BOARD_ID, new Set()),
        ]);

        router.replace(buildBoardHref(createdBoardId));
      } catch {
        editorStore
          .getState()
          .markHandoffFailed(
            "Could not save your guest sketch to the cloud. Your local copy is still safe.",
          );
      }
    },
    [clearScheduledLocalSave, editorStore, persistGuestSnapshot, router],
  );

  return {
    hydratedInitialData,
    registerExcalidrawApi,
    getExcalidrawApi,
    handleExcalidrawSceneChange,
    changeGuestCanvasTheme,
    changeGuestBoardMode,
    clearGuestCanvas,
    insertStarterPreset,
    startSignInFlow,
    promoteGuestBoardToWorkspace,
  };
}
