"use client";

import {
  CaptureUpdateAction,
  convertToExcalidrawElements,
  getSceneVersion,
} from "@excalidraw/excalidraw";
import type {
  AppState,
  BinaryFileData,
  BinaryFiles,
  ExcalidrawImperativeAPI,
  ExcalidrawInitialDataState,
} from "@excalidraw/excalidraw/types";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  BOARD_TITLE_MAX_LENGTH,
  type BoardEditorData,
  type BoardMode,
  buildBoardHref,
  type CanvasSurface,
  DEFAULT_BOARD_TITLE,
} from "@/boards/lib/board-types";
import { buildStarterPresetSkeletons } from "@/boards/lib/canvas-presets";
import {
  buildBoardSceneFingerprint,
  type CanvasSceneSettings,
  CLOUD_IDLE_SYNC_DEBOUNCE_MS,
  type CloudConflictSnapshot,
  extractReferencedImageFileIds,
  KEEPALIVE_SAFE_PAYLOAD_BYTES,
  LOCAL_SAVE_DEBOUNCE_MS,
  type LocalBoardDraftRecord,
  type PersistBoardSceneRequest,
  type PersistBoardSceneResponse,
  type PersistedCanvasElement,
  parseCanvasSceneSettings,
  parsePersistedCanvasElements,
} from "@/boards/lib/canvas-scene-types";
import {
  collectActiveExcalidrawImageFileIds,
  type ExcalidrawSceneElements,
  type ExcalidrawSceneFiles,
  extractPersistableSceneSettings,
  restorePersistedElementsForExcalidraw,
  serializeActiveElementsForStorage,
  toCachedBoardFile,
  toExcalidrawBinaryFileData,
} from "@/boards/lib/excalidraw-serialization";
import {
  readLocalBoardDraft,
  writeLocalBoardDraft,
} from "@/boards/lib/local-board-storage";
import type { BoardEditorStore } from "@/boards/store/board-editor-store";
import {
  downloadBoardFile,
  uploadBoardFile,
} from "@/cloudinary/client/board-file-api";
import {
  type CachedBoardFile,
  MAX_CONCURRENT_FILE_UPLOADS,
} from "@/cloudinary/lib/constants";
import {
  pruneStaleLocalBoardFiles,
  readLocalBoardFile,
  readMultipleLocalBoardFiles,
  writeLocalBoardFile,
} from "@/cloudinary/lib/local-file-cache";

interface MutableSceneSnapshot {
  elements: PersistedCanvasElement[];
  settings: CanvasSceneSettings;
  boardTitle: string;
  canvasTheme: CanvasSurface;
  boardMode: BoardMode;
  sceneVersion: number;
  fingerprint: string;
}

export function useBoardSyncEngine(
  board: BoardEditorData,
  editorStore: BoardEditorStore,
) {
  const router = useRouter();
  const [hydratedInitialData, setHydratedInitialData] =
    useState<ExcalidrawInitialDataState | null>(null);

  const excalidrawApiRef = useRef<ExcalidrawImperativeAPI | null>(null);
  const latestSnapshotRef = useRef<MutableSceneSnapshot | null>(null);
  const lastCloudSyncedFingerprintRef = useRef<string>("");
  const serverVersionRef = useRef<number>(board.scene.version);
  const isDirtyRef = useRef<boolean>(false);
  const isCloudSyncInFlightRef = useRef<boolean>(false);
  const resyncQueuedAfterInFlightRef = useRef<boolean>(false);
  const localSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cloudIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isApplyingExternalSceneRef = useRef<boolean>(false);

  const cloudFileIdsRef = useRef<Set<string>>(new Set(board.cloudFileIds));
  const cachedLocalFileIdsRef = useRef<Set<string>>(new Set());
  const pendingUploadFileIdsRef = useRef<Set<string>>(new Set());
  const inMemoryFilesRef = useRef(new Map<string, CachedBoardFile>());
  const pendingApiFilesRef = useRef<BinaryFileData[]>([]);

  const clearScheduledTimers = useCallback(() => {
    if (localSaveTimerRef.current !== null) {
      clearTimeout(localSaveTimerRef.current);
      localSaveTimerRef.current = null;
    }
    if (cloudIdleTimerRef.current !== null) {
      clearTimeout(cloudIdleTimerRef.current);
      cloudIdleTimerRef.current = null;
    }
  }, []);

  const persistSnapshotToIndexedDB = useCallback(
    async (
      snapshot: MutableSceneSnapshot,
      isDirty: boolean,
      baseVersion: number,
    ) => {
      const record: LocalBoardDraftRecord = {
        boardId: board.id,
        boardTitle: snapshot.boardTitle,
        canvasTheme: snapshot.canvasTheme,
        boardMode: snapshot.boardMode,
        elements: snapshot.elements,
        settings: snapshot.settings,
        baseVersion,
        isDirty,
        localUpdatedAt: new Date().toISOString(),
      };
      await writeLocalBoardDraft(record);
    },
    [board.id],
  );

  const flushFilesToExcalidrawApi = useCallback(
    (files: readonly BinaryFileData[]) => {
      if (files.length === 0) {
        return;
      }

      if (excalidrawApiRef.current) {
        excalidrawApiRef.current.addFiles([...files]);
      } else {
        pendingApiFilesRef.current.push(...files);
      }
    },
    [],
  );

  const hydrateMissingCloudFiles = useCallback(
    async (fileIds: readonly string[], isCancelledCheck: () => boolean) => {
      const missingCloudIds = fileIds.filter(
        (fileId) =>
          !cachedLocalFileIdsRef.current.has(fileId) &&
          cloudFileIdsRef.current.has(fileId),
      );

      if (missingCloudIds.length === 0) {
        return;
      }

      for (
        let offset = 0;
        offset < missingCloudIds.length;
        offset += MAX_CONCURRENT_FILE_UPLOADS
      ) {
        if (isCancelledCheck()) {
          return;
        }

        const batch = missingCloudIds.slice(
          offset,
          offset + MAX_CONCURRENT_FILE_UPLOADS,
        );

        const downloadedFiles = await Promise.all(
          batch.map((fileId) =>
            downloadBoardFile({ boardId: board.id, fileId }),
          ),
        );

        if (isCancelledCheck()) {
          return;
        }

        const readyForCanvas: BinaryFileData[] = [];

        for (const file of downloadedFiles) {
          if (!file) {
            continue;
          }
          cachedLocalFileIdsRef.current.add(file.id);
          inMemoryFilesRef.current.set(file.id, file);
          readyForCanvas.push(toExcalidrawBinaryFileData(file));
          void writeLocalBoardFile(board.id, file);
        }

        flushFilesToExcalidrawApi(readyForCanvas);
      }
    },
    [board.id, flushFilesToExcalidrawApi],
  );

  const uploadPendingBoardFilesToCloud = useCallback(
    async (
      activeElements: readonly PersistedCanvasElement[],
    ): Promise<string | null> => {
      const activeFileIds = new Set(
        extractReferencedImageFileIds(activeElements),
      );

      for (const pendingId of Array.from(pendingUploadFileIdsRef.current)) {
        if (
          !activeFileIds.has(pendingId) ||
          cloudFileIdsRef.current.has(pendingId)
        ) {
          pendingUploadFileIdsRef.current.delete(pendingId);
        }
      }

      const fileIdsToUpload = Array.from(pendingUploadFileIdsRef.current);
      if (fileIdsToUpload.length === 0) {
        return null;
      }

      let firstUploadError: string | null = null;

      for (
        let offset = 0;
        offset < fileIdsToUpload.length;
        offset += MAX_CONCURRENT_FILE_UPLOADS
      ) {
        const batch = fileIdsToUpload.slice(
          offset,
          offset + MAX_CONCURRENT_FILE_UPLOADS,
        );

        const outcomes = await Promise.all(
          batch.map(async (fileId) => {
            const cachedFile =
              inMemoryFilesRef.current.get(fileId) ??
              (await readLocalBoardFile(board.id, fileId));

            if (!cachedFile) {
              pendingUploadFileIdsRef.current.delete(fileId);
              return null;
            }

            inMemoryFilesRef.current.set(fileId, cachedFile);
            const result = await uploadBoardFile({
              boardId: board.id,
              file: cachedFile,
            });

            if (result.ok) {
              cloudFileIdsRef.current.add(fileId);
              pendingUploadFileIdsRef.current.delete(fileId);
              return null;
            }

            if (
              result.code === "INVALID_FILE" ||
              result.code === "QUOTA_EXCEEDED"
            ) {
              pendingUploadFileIdsRef.current.delete(fileId);
            }

            return result.error;
          }),
        );

        for (const errorMessage of outcomes) {
          if (errorMessage && !firstUploadError) {
            firstUploadError = errorMessage;
          }
        }
      }

      return firstUploadError;
    },
    [board.id],
  );

  const pushDirtySceneToCloud = useCallback(
    async (options?: { forceOverwrite?: boolean; keepalive?: boolean }) => {
      const snapshot = latestSnapshotRef.current;
      if (!snapshot) {
        return;
      }

      const forceOverwrite = options?.forceOverwrite ?? false;
      const keepalive = options?.keepalive ?? false;
      const hasPendingFileUploads = pendingUploadFileIdsRef.current.size > 0;

      if (!forceOverwrite && !isDirtyRef.current && !hasPendingFileUploads) {
        return;
      }

      if (typeof navigator !== "undefined" && !navigator.onLine) {
        editorStore.getState().setOnlineStatus(false);
        return;
      }

      if (!forceOverwrite && editorStore.getState().conflictSnapshot !== null) {
        return;
      }

      if (isCloudSyncInFlightRef.current) {
        resyncQueuedAfterInFlightRef.current = true;
        return;
      }

      if (cloudIdleTimerRef.current !== null) {
        clearTimeout(cloudIdleTimerRef.current);
        cloudIdleTimerRef.current = null;
      }

      isCloudSyncInFlightRef.current = true;
      const fingerprintAtRequestStart = snapshot.fingerprint;

      if (!keepalive) {
        editorStore.getState().markCloudSyncStarted();
      }

      try {
        let fileUploadError: string | null = null;
        if (!keepalive && pendingUploadFileIdsRef.current.size > 0) {
          fileUploadError = await uploadPendingBoardFilesToCloud(
            snapshot.elements,
          );
        }

        const requestPayload: PersistBoardSceneRequest = {
          elements: snapshot.elements,
          settings: snapshot.settings,
          canvasTheme: snapshot.canvasTheme,
          boardMode: snapshot.boardMode,
          boardTitle: snapshot.boardTitle,
          baseVersion: serverVersionRef.current,
          forceOverwrite,
        };

        const serializedBody = JSON.stringify(requestPayload);
        const canUseKeepalive =
          keepalive &&
          new TextEncoder().encode(serializedBody).byteLength <=
            KEEPALIVE_SAFE_PAYLOAD_BYTES;

        const response = await fetch(
          `/api/boards/${encodeURIComponent(board.id)}/scene`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: serializedBody,
            keepalive: canUseKeepalive,
          },
        );

        if (response.status === 401) {
          const returnUrl = encodeURIComponent(buildBoardHref(board.id));
          router.push(`/auth?callbackURL=${returnUrl}`);
          return;
        }

        const result = (await response.json()) as PersistBoardSceneResponse;

        if (result.ok) {
          serverVersionRef.current = result.version;
          const latestNow = latestSnapshotRef.current;
          const latestActiveFileIds = latestNow
            ? new Set(extractReferencedImageFileIds(latestNow.elements))
            : new Set<string>();

          for (const prunedFileId of result.prunedFileIds) {
            cloudFileIdsRef.current.delete(prunedFileId);
            if (latestActiveFileIds.has(prunedFileId)) {
              pendingUploadFileIdsRef.current.add(prunedFileId);
            }
          }

          const hasNewerLocalEdits =
            (latestNow !== null &&
              latestNow.fingerprint !== fingerprintAtRequestStart) ||
            pendingUploadFileIdsRef.current.size > 0;

          if (!hasNewerLocalEdits) {
            isDirtyRef.current = false;
            lastCloudSyncedFingerprintRef.current = fingerprintAtRequestStart;
          }

          if (fileUploadError) {
            editorStore.getState().markCloudSyncFailed(fileUploadError);
          } else {
            editorStore.getState().markCloudSyncSucceeded({
              version: result.version,
              updatedAt: result.updatedAt,
              stillDirty: hasNewerLocalEdits,
            });
          }

          if (latestNow) {
            await persistSnapshotToIndexedDB(
              latestNow,
              hasNewerLocalEdits,
              result.version,
            );
          }
          return;
        }

        if (result.code === "VERSION_CONFLICT") {
          editorStore.getState().markVersionConflict(result.serverScene);
          return;
        }

        editorStore.getState().markCloudSyncFailed(result.error);
      } catch {
        editorStore
          .getState()
          .markCloudSyncFailed(
            "Could not reach server. Changes are safe locally.",
          );
      } finally {
        isCloudSyncInFlightRef.current = false;
        if (resyncQueuedAfterInFlightRef.current) {
          resyncQueuedAfterInFlightRef.current = false;
          if (
            (isDirtyRef.current || pendingUploadFileIdsRef.current.size > 0) &&
            editorStore.getState().conflictSnapshot === null
          ) {
            void pushDirtySceneToCloud();
          }
        }
      }
    },
    [
      board.id,
      editorStore,
      persistSnapshotToIndexedDB,
      router,
      uploadPendingBoardFilesToCloud,
    ],
  );

  const scheduleLocalAndIdleCloudPersistence = useCallback(
    (nextSnapshot: MutableSceneSnapshot) => {
      latestSnapshotRef.current = nextSnapshot;
      isDirtyRef.current = true;
      editorStore.getState().markDirtyLocalDraft();

      if (localSaveTimerRef.current !== null) {
        clearTimeout(localSaveTimerRef.current);
      }
      localSaveTimerRef.current = setTimeout(() => {
        localSaveTimerRef.current = null;
        const current = latestSnapshotRef.current;
        if (current) {
          void persistSnapshotToIndexedDB(
            current,
            true,
            serverVersionRef.current,
          );
        }
      }, LOCAL_SAVE_DEBOUNCE_MS);

      if (cloudIdleTimerRef.current !== null) {
        clearTimeout(cloudIdleTimerRef.current);
      }
      cloudIdleTimerRef.current = setTimeout(() => {
        cloudIdleTimerRef.current = null;
        void pushDirtySceneToCloud();
      }, CLOUD_IDLE_SYNC_DEBOUNCE_MS);
    },
    [editorStore, persistSnapshotToIndexedDB, pushDirtySceneToCloud],
  );

  useEffect(() => {
    let isCancelled = false;

    async function hydrateInitialBoardScene() {
      const onlineNow =
        typeof navigator === "undefined" ? true : navigator.onLine;
      editorStore.getState().setOnlineStatus(onlineNow);

      const serverElements = parsePersistedCanvasElements(board.scene.elements);
      const serverSettings = parseCanvasSceneSettings(
        board.scene.settings,
        board.canvasTheme,
      );
      const localDraft = await readLocalBoardDraft(board.id);

      if (isCancelled) {
        return;
      }

      const dirtyLocalDraft = localDraft?.isDirty ? localDraft : null;
      const hasCloudConflict =
        dirtyLocalDraft !== null &&
        board.scene.version > dirtyLocalDraft.baseVersion;

      let chosenElements: ExcalidrawSceneElements;
      let chosenPersistedElements: PersistedCanvasElement[];
      let chosenSettings: CanvasSceneSettings;
      let chosenBoardTitle: string;
      let chosenCanvasTheme: CanvasSurface;
      let chosenBoardMode: BoardMode;
      let shouldSyncCatchUpImmediately = false;
      let conflictSnapshot: CloudConflictSnapshot | null = null;

      if (dirtyLocalDraft !== null) {
        chosenPersistedElements = dirtyLocalDraft.elements;
        chosenElements = restorePersistedElementsForExcalidraw(
          dirtyLocalDraft.elements,
        );
        chosenSettings = dirtyLocalDraft.settings;
        chosenBoardTitle = dirtyLocalDraft.boardTitle;
        chosenCanvasTheme = dirtyLocalDraft.canvasTheme;
        chosenBoardMode = dirtyLocalDraft.boardMode;
        serverVersionRef.current = dirtyLocalDraft.baseVersion;
        isDirtyRef.current = true;

        if (hasCloudConflict) {
          conflictSnapshot = {
            boardTitle: board.title,
            canvasTheme: serverSettings.theme,
            boardMode: serverSettings.boardMode,
            elements: serverElements,
            settings: serverSettings,
            version: board.scene.version,
            updatedAt: board.scene.updatedAt,
          };
        } else {
          shouldSyncCatchUpImmediately = onlineNow;
        }
      } else {
        const shouldSeedStarterPreset =
          serverElements.length === 0 &&
          board.scene.version === 1 &&
          board.sketchPreset !== "BLANK";

        if (shouldSeedStarterPreset) {
          const starterSkeletons = buildStarterPresetSkeletons(
            board.sketchPreset,
          );
          chosenElements = convertToExcalidrawElements(starterSkeletons);
          chosenPersistedElements =
            serializeActiveElementsForStorage(chosenElements);
        } else {
          chosenPersistedElements = serverElements;
          chosenElements =
            restorePersistedElementsForExcalidraw(serverElements);
        }

        chosenSettings = serverSettings;
        chosenBoardTitle = board.title;
        chosenCanvasTheme = serverSettings.theme;
        chosenBoardMode = serverSettings.boardMode;
        serverVersionRef.current = board.scene.version;
        isDirtyRef.current = shouldSeedStarterPreset;
      }

      const referencedFileIds = extractReferencedImageFileIds(
        chosenPersistedElements,
      );
      const localCachedFiles = await readMultipleLocalBoardFiles(
        board.id,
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

        if (!cloudFileIdsRef.current.has(fileId)) {
          pendingUploadFileIdsRef.current.add(fileId);
          if (!hasCloudConflict && onlineNow) {
            shouldSyncCatchUpImmediately = true;
          }
        }
      }

      const initialSceneVersion = getSceneVersion(chosenElements);
      const initialFingerprint = buildBoardSceneFingerprint({
        sceneVersion: initialSceneVersion,
        boardTitle: chosenBoardTitle,
        canvasTheme: chosenCanvasTheme,
        boardMode: chosenBoardMode,
        settings: chosenSettings,
      });

      latestSnapshotRef.current = {
        elements: chosenPersistedElements,
        settings: chosenSettings,
        boardTitle: chosenBoardTitle,
        canvasTheme: chosenCanvasTheme,
        boardMode: chosenBoardMode,
        sceneVersion: initialSceneVersion,
        fingerprint: initialFingerprint,
      };

      if (!isDirtyRef.current && pendingUploadFileIdsRef.current.size === 0) {
        lastCloudSyncedFingerprintRef.current = initialFingerprint;
      }

      const hasPendingLocalWork =
        isDirtyRef.current || pendingUploadFileIdsRef.current.size > 0;

      editorStore.getState().hydrateFromSyncCheck({
        boardTitle: chosenBoardTitle,
        canvasTheme: chosenCanvasTheme,
        boardMode: chosenBoardMode,
        serverVersion: board.scene.version,
        lastSyncedAt: board.scene.updatedAt,
        isDirty: hasPendingLocalWork,
        syncStatus: conflictSnapshot
          ? "conflict"
          : hasPendingLocalWork
            ? onlineNow
              ? "saved-local"
              : "offline"
            : onlineNow
              ? "synced"
              : "offline",
        conflictSnapshot,
      });

      await persistSnapshotToIndexedDB(
        latestSnapshotRef.current,
        isDirtyRef.current,
        serverVersionRef.current,
      );

      if (!hasPendingLocalWork && !hasCloudConflict) {
        void pruneStaleLocalBoardFiles(board.id, new Set(referencedFileIds));
      }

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

      if (onlineNow) {
        void hydrateMissingCloudFiles(referencedFileIds, () => isCancelled);
      }

      if (shouldSyncCatchUpImmediately) {
        void pushDirtySceneToCloud();
      }
    }

    void hydrateInitialBoardScene();

    return () => {
      isCancelled = true;
    };
  }, [
    board.canvasTheme,
    board.id,
    board.scene.elements,
    board.scene.settings,
    board.scene.updatedAt,
    board.scene.version,
    board.sketchPreset,
    board.title,
    editorStore,
    hydrateMissingCloudFiles,
    persistSnapshotToIndexedDB,
    pushDirtySceneToCloud,
  ]);

  useEffect(() => {
    function handleOnline() {
      editorStore.getState().setOnlineStatus(true);
      if (
        (isDirtyRef.current || pendingUploadFileIdsRef.current.size > 0) &&
        editorStore.getState().conflictSnapshot === null
      ) {
        void pushDirtySceneToCloud();
      }
    }

    function handleOffline() {
      editorStore.getState().setOnlineStatus(false);
    }

    function flushDirtyStateBeforeLeave() {
      const currentSnapshot = latestSnapshotRef.current;
      if (!currentSnapshot || !isDirtyRef.current) {
        return;
      }

      void persistSnapshotToIndexedDB(
        currentSnapshot,
        true,
        serverVersionRef.current,
      );
      void pushDirtySceneToCloud({ keepalive: true });
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") {
        flushDirtyStateBeforeLeave();
      }
    }

    function handleSaveShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        const currentSnapshot = latestSnapshotRef.current;
        if (currentSnapshot && isDirtyRef.current) {
          void persistSnapshotToIndexedDB(
            currentSnapshot,
            true,
            serverVersionRef.current,
          );
        }
        void pushDirtySceneToCloud();
      }
    }

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("pagehide", flushDirtyStateBeforeLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("keydown", handleSaveShortcut);

    return () => {
      clearScheduledTimers();
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("pagehide", flushDirtyStateBeforeLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("keydown", handleSaveShortcut);
    };
  }, [
    clearScheduledTimers,
    editorStore,
    persistSnapshotToIndexedDB,
    pushDirtySceneToCloud,
  ]);

  const getExcalidrawApi = useCallback(() => excalidrawApiRef.current, []);
  const registerExcalidrawApi = useCallback((api: ExcalidrawImperativeAPI) => {
    excalidrawApiRef.current = api;
    if (pendingApiFilesRef.current.length > 0) {
      api.addFiles(pendingApiFilesRef.current);
      pendingApiFilesRef.current = [];
    }
  }, []);

  const handleExcalidrawSceneChange = useCallback(
    (
      elements: ExcalidrawSceneElements,
      appState: AppState,
      files: ExcalidrawSceneFiles,
    ) => {
      if (isApplyingExternalSceneRef.current) {
        return;
      }

      const activeFileIds = collectActiveExcalidrawImageFileIds(elements);
      let hasFileUploadQueueChange = false;

      for (const fileEntry of Object.values(files)) {
        const cachedFile = toCachedBoardFile(fileEntry);
        if (!cachedFile) {
          continue;
        }

        if (!cachedLocalFileIdsRef.current.has(cachedFile.id)) {
          cachedLocalFileIdsRef.current.add(cachedFile.id);
          inMemoryFilesRef.current.set(cachedFile.id, cachedFile);
          void writeLocalBoardFile(board.id, cachedFile);
        }
      }

      for (const activeFileId of activeFileIds) {
        if (
          !cloudFileIdsRef.current.has(activeFileId) &&
          !pendingUploadFileIdsRef.current.has(activeFileId)
        ) {
          pendingUploadFileIdsRef.current.add(activeFileId);
          hasFileUploadQueueChange = true;
        }
      }

      for (const pendingId of Array.from(pendingUploadFileIdsRef.current)) {
        if (!activeFileIds.has(pendingId)) {
          pendingUploadFileIdsRef.current.delete(pendingId);
        }
      }

      const previousSnapshot = latestSnapshotRef.current;
      const { boardTitle, canvasTheme, boardMode } = editorStore.getState();
      const nextSettings = extractPersistableSceneSettings(
        appState,
        canvasTheme,
        boardMode,
      );
      const nextSceneVersion = getSceneVersion(elements);
      const nextFingerprint = buildBoardSceneFingerprint({
        sceneVersion: nextSceneVersion,
        boardTitle,
        canvasTheme,
        boardMode,
        settings: nextSettings,
      });

      if (
        !hasFileUploadQueueChange &&
        previousSnapshot &&
        nextFingerprint === previousSnapshot.fingerprint
      ) {
        previousSnapshot.settings = nextSettings;
        return;
      }

      if (
        !hasFileUploadQueueChange &&
        !isDirtyRef.current &&
        nextFingerprint === lastCloudSyncedFingerprintRef.current
      ) {
        return;
      }

      scheduleLocalAndIdleCloudPersistence({
        elements: serializeActiveElementsForStorage(elements),
        settings: nextSettings,
        boardTitle,
        canvasTheme,
        boardMode,
        sceneVersion: nextSceneVersion,
        fingerprint: nextFingerprint,
      });
    },
    [board.id, editorStore, scheduleLocalAndIdleCloudPersistence],
  );

  const changeBoardCanvasTheme = useCallback(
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

      scheduleLocalAndIdleCloudPersistence({
        ...currentSnapshot,
        canvasTheme: nextSurface,
        settings: nextSettings,
        fingerprint: buildBoardSceneFingerprint({
          sceneVersion: currentSnapshot.sceneVersion,
          boardTitle: currentSnapshot.boardTitle,
          canvasTheme: nextSurface,
          boardMode: currentSnapshot.boardMode,
          settings: nextSettings,
        }),
      });
    },
    [editorStore, scheduleLocalAndIdleCloudPersistence],
  );

  const changeBoardMode = useCallback(
    (nextMode: BoardMode) => {
      const currentSnapshot = latestSnapshotRef.current;
      if (!currentSnapshot || currentSnapshot.boardMode === nextMode) {
        return;
      }

      editorStore.getState().setBoardMode(nextMode);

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

      scheduleLocalAndIdleCloudPersistence({
        ...currentSnapshot,
        boardMode: nextMode,
        settings: nextSettings,
        fingerprint: buildBoardSceneFingerprint({
          sceneVersion: currentSnapshot.sceneVersion,
          boardTitle: currentSnapshot.boardTitle,
          canvasTheme: currentSnapshot.canvasTheme,
          boardMode: nextMode,
          settings: nextSettings,
        }),
      });
    },
    [editorStore, scheduleLocalAndIdleCloudPersistence],
  );

  const commitBoardRename = useCallback(
    (rawTitle: string) => {
      const normalizedTitle =
        rawTitle.trim().slice(0, BOARD_TITLE_MAX_LENGTH) || DEFAULT_BOARD_TITLE;
      const currentSnapshot = latestSnapshotRef.current;

      editorStore.getState().setBoardTitle(normalizedTitle);

      if (!currentSnapshot || currentSnapshot.boardTitle === normalizedTitle) {
        return;
      }

      scheduleLocalAndIdleCloudPersistence({
        ...currentSnapshot,
        boardTitle: normalizedTitle,
        fingerprint: buildBoardSceneFingerprint({
          sceneVersion: currentSnapshot.sceneVersion,
          boardTitle: normalizedTitle,
          canvasTheme: currentSnapshot.canvasTheme,
          boardMode: currentSnapshot.boardMode,
          settings: currentSnapshot.settings,
        }),
      });
    },
    [editorStore, scheduleLocalAndIdleCloudPersistence],
  );

  const triggerManualCloudSync = useCallback(() => {
    const currentSnapshot = latestSnapshotRef.current;
    if (currentSnapshot && isDirtyRef.current) {
      void persistSnapshotToIndexedDB(
        currentSnapshot,
        true,
        serverVersionRef.current,
      );
    }
    void pushDirtySceneToCloud();
  }, [persistSnapshotToIndexedDB, pushDirtySceneToCloud]);

  const resolveConflictWithLocalDraft = useCallback(() => {
    const conflict = editorStore.getState().conflictSnapshot;
    if (conflict) {
      serverVersionRef.current = conflict.version;
    }
    editorStore.getState().clearConflictSnapshot();
    void pushDirtySceneToCloud({ forceOverwrite: true });
  }, [editorStore, pushDirtySceneToCloud]);

  const resolveConflictWithCloudScene = useCallback(async () => {
    const conflict = editorStore.getState().conflictSnapshot;
    if (!conflict) {
      return;
    }

    clearScheduledTimers();
    isApplyingExternalSceneRef.current = true;

    try {
      const restoredElements = restorePersistedElementsForExcalidraw(
        conflict.elements,
      );

      excalidrawApiRef.current?.updateScene({
        elements: restoredElements,
        appState: {
          viewBackgroundColor: conflict.settings.viewBackgroundColor,
          gridModeEnabled: conflict.settings.gridModeEnabled,
          zenModeEnabled: conflict.settings.zenModeEnabled,
        },
        captureUpdate: CaptureUpdateAction.NEVER,
      });

      const restoredSceneVersion = getSceneVersion(restoredElements);
      const restoredFingerprint = buildBoardSceneFingerprint({
        sceneVersion: restoredSceneVersion,
        boardTitle: conflict.boardTitle,
        canvasTheme: conflict.canvasTheme,
        boardMode: conflict.boardMode,
        settings: conflict.settings,
      });

      serverVersionRef.current = conflict.version;
      isDirtyRef.current = false;
      lastCloudSyncedFingerprintRef.current = restoredFingerprint;

      latestSnapshotRef.current = {
        elements: conflict.elements,
        settings: conflict.settings,
        boardTitle: conflict.boardTitle,
        canvasTheme: conflict.canvasTheme,
        boardMode: conflict.boardMode,
        sceneVersion: restoredSceneVersion,
        fingerprint: restoredFingerprint,
      };

      editorStore.getState().hydrateFromSyncCheck({
        boardTitle: conflict.boardTitle,
        canvasTheme: conflict.canvasTheme,
        boardMode: conflict.boardMode,
        serverVersion: conflict.version,
        lastSyncedAt: conflict.updatedAt,
        isDirty: false,
        syncStatus: editorStore.getState().isOnline ? "synced" : "offline",
        conflictSnapshot: null,
      });

      await persistSnapshotToIndexedDB(
        latestSnapshotRef.current,
        false,
        conflict.version,
      );

      const referencedIds = extractReferencedImageFileIds(conflict.elements);
      void hydrateMissingCloudFiles(referencedIds, () => false);
    } finally {
      isApplyingExternalSceneRef.current = false;
    }
  }, [
    clearScheduledTimers,
    editorStore,
    hydrateMissingCloudFiles,
    persistSnapshotToIndexedDB,
  ]);

  return {
    hydratedInitialData,
    registerExcalidrawApi,
    getExcalidrawApi,
    handleExcalidrawSceneChange,
    changeBoardCanvasTheme,
    changeBoardMode,
    commitBoardRename,
    triggerManualCloudSync,
    resolveConflictWithLocalDraft,
    resolveConflictWithCloudScene,
  };
}
