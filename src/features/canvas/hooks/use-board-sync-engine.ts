"use client"

import {
  CaptureUpdateAction,
  convertToExcalidrawElements,
  getSceneVersion,
  restoreElements,
} from "@excalidraw/excalidraw"
import type {
  AppState,
  ExcalidrawImperativeAPI,
  ExcalidrawInitialDataState,
  ExcalidrawProps,
} from "@excalidraw/excalidraw/types"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"

import { buildStarterPresetSkeletons } from "@/features/canvas/lib/canvas-presets"
import {
  buildBoardSceneFingerprint,
  type CanvasSceneSettings,
  CLOUD_IDLE_SYNC_DEBOUNCE_MS,
  type CloudConflictSnapshot,
  KEEPALIVE_SAFE_PAYLOAD_BYTES,
  LOCAL_SAVE_DEBOUNCE_MS,
  type LocalBoardDraftRecord,
  type PersistBoardSceneRequest,
  type PersistBoardSceneResponse,
  type PersistedCanvasElement,
  parseCanvasSceneSettings,
  parsePersistedCanvasElements,
  sanitizePersistedElement,
} from "@/features/canvas/lib/canvas-scene-types"
import {
  readLocalBoardDraft,
  writeLocalBoardDraft,
} from "@/features/canvas/lib/local-board-storage"
import type { BoardEditorStore } from "@/features/canvas/store/board-editor-store"
import {
  BOARD_NAME_MAX_LENGTH,
  buildWorkspaceBoardHref,
  DEFAULT_BOARD_NAME,
} from "@/features/workspace/lib/constants"
import type {
  AuthorizedWorkspaceBoard,
  BoardMode,
  CanvasSurface,
} from "@/features/workspace/lib/types"

export type ExcalidrawSceneElements = Parameters<
  NonNullable<ExcalidrawProps["onChange"]>
>[0]
type ExcalidrawSingleElement = ExcalidrawSceneElements[number]

interface MutableSceneSnapshot {
  elements: PersistedCanvasElement[]
  settings: CanvasSceneSettings
  boardName: string
  canvasTheme: CanvasSurface
  boardMode: BoardMode
  sceneVersion: number
  fingerprint: string
}

function isRestorableExcalidrawElement(
  candidate: PersistedCanvasElement
): candidate is ExcalidrawSingleElement & PersistedCanvasElement {
  return (
    typeof candidate.id === "string" &&
    typeof candidate.type === "string" &&
    typeof candidate.x === "number" &&
    typeof candidate.y === "number"
  )
}

function restorePersistedElementsForExcalidraw(
  persistedElements: readonly PersistedCanvasElement[]
): ExcalidrawSceneElements {
  const validElements = persistedElements
    .map(sanitizePersistedElement)
    .filter(isRestorableExcalidrawElement)

  return restoreElements(validElements, null)
}

function serializeActiveElementsForStorage(
  elements: ExcalidrawSceneElements
): PersistedCanvasElement[] {
  const activeElements = elements.filter((element) => !element.isDeleted)
  const clonedJson: unknown = JSON.parse(JSON.stringify(activeElements))
  return parsePersistedCanvasElements(clonedJson)
}

function extractPersistableSceneSettings(
  appState: AppState,
  canvasTheme: CanvasSurface,
  boardMode: BoardMode
): CanvasSceneSettings {
  return {
    theme: canvasTheme,
    boardMode,
    viewBackgroundColor: appState.viewBackgroundColor || "transparent",
    gridModeEnabled: Boolean(appState.gridModeEnabled),
    zenModeEnabled: Boolean(appState.zenModeEnabled),
    scrollX: Number.isFinite(appState.scrollX) ? appState.scrollX : 0,
    scrollY: Number.isFinite(appState.scrollY) ? appState.scrollY : 0,
    zoomValue: Number.isFinite(appState.zoom.value) ? appState.zoom.value : 1,
  }
}

export function useBoardSyncEngine(
  board: AuthorizedWorkspaceBoard,
  editorStore: BoardEditorStore
) {
  const router = useRouter()
  const [hydratedInitialData, setHydratedInitialData] =
    useState<ExcalidrawInitialDataState | null>(null)

  const excalidrawApiRef = useRef<ExcalidrawImperativeAPI | null>(null)
  const latestSnapshotRef = useRef<MutableSceneSnapshot | null>(null)
  const lastCloudSyncedFingerprintRef = useRef<string>("")
  const serverVersionRef = useRef<number>(board.scene.version)
  const isDirtyRef = useRef<boolean>(false)
  const isCloudSyncInFlightRef = useRef<boolean>(false)
  const resyncQueuedAfterInFlightRef = useRef<boolean>(false)
  const localSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const cloudIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isApplyingExternalSceneRef = useRef<boolean>(false)

  const clearScheduledTimers = useCallback(() => {
    if (localSaveTimerRef.current !== null) {
      clearTimeout(localSaveTimerRef.current)
      localSaveTimerRef.current = null
    }
    if (cloudIdleTimerRef.current !== null) {
      clearTimeout(cloudIdleTimerRef.current)
      cloudIdleTimerRef.current = null
    }
  }, [])

  const persistSnapshotToIndexedDB = useCallback(
    async (
      snapshot: MutableSceneSnapshot,
      isDirty: boolean,
      baseVersion: number
    ) => {
      const record: LocalBoardDraftRecord = {
        boardId: board.id,
        boardName: snapshot.boardName,
        canvasTheme: snapshot.canvasTheme,
        boardMode: snapshot.boardMode,
        elements: snapshot.elements,
        settings: snapshot.settings,
        baseVersion,
        isDirty,
        localUpdatedAt: new Date().toISOString(),
      }
      await writeLocalBoardDraft(record)
    },
    [board.id]
  )

  const pushDirtySceneToCloud = useCallback(
    async (options?: { forceOverwrite?: boolean; keepalive?: boolean }) => {
      const snapshot = latestSnapshotRef.current
      if (!snapshot) {
        return
      }

      const forceOverwrite = options?.forceOverwrite ?? false
      const keepalive = options?.keepalive ?? false

      if (!forceOverwrite && !isDirtyRef.current) {
        return
      }

      if (typeof navigator !== "undefined" && !navigator.onLine) {
        editorStore.getState().setOnlineStatus(false)
        return
      }

      if (!forceOverwrite && editorStore.getState().conflictSnapshot !== null) {
        return
      }

      if (isCloudSyncInFlightRef.current) {
        resyncQueuedAfterInFlightRef.current = true
        return
      }

      if (cloudIdleTimerRef.current !== null) {
        clearTimeout(cloudIdleTimerRef.current)
        cloudIdleTimerRef.current = null
      }

      isCloudSyncInFlightRef.current = true
      const fingerprintAtRequestStart = snapshot.fingerprint

      if (!keepalive) {
        editorStore.getState().markCloudSyncStarted()
      }

      const requestPayload: PersistBoardSceneRequest = {
        elements: snapshot.elements,
        settings: snapshot.settings,
        canvasTheme: snapshot.canvasTheme,
        boardMode: snapshot.boardMode,
        boardName: snapshot.boardName,
        baseVersion: serverVersionRef.current,
        forceOverwrite,
      }

      const serializedBody = JSON.stringify(requestPayload)
      const canUseKeepalive =
        keepalive &&
        new TextEncoder().encode(serializedBody).byteLength <=
          KEEPALIVE_SAFE_PAYLOAD_BYTES

      try {
        const response = await fetch(
          `/api/workspace/${encodeURIComponent(board.slug)}/scene`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: serializedBody,
            keepalive: canUseKeepalive,
          }
        )

        if (response.status === 401) {
          const returnUrl = encodeURIComponent(
            buildWorkspaceBoardHref(board.slug)
          )
          router.push(`/auth?callbackURL=${returnUrl}`)
          return
        }

        const result = (await response.json()) as PersistBoardSceneResponse

        if (result.ok) {
          serverVersionRef.current = result.version
          const latestNow = latestSnapshotRef.current
          const hasNewerLocalEdits =
            latestNow !== null &&
            latestNow.fingerprint !== fingerprintAtRequestStart

          if (!hasNewerLocalEdits) {
            isDirtyRef.current = false
            lastCloudSyncedFingerprintRef.current = fingerprintAtRequestStart
          }

          editorStore.getState().markCloudSyncSucceeded({
            version: result.version,
            updatedAt: result.updatedAt,
            stillDirty: hasNewerLocalEdits,
          })

          if (latestNow) {
            await persistSnapshotToIndexedDB(
              latestNow,
              hasNewerLocalEdits,
              result.version
            )
          }
          return
        }

        if (result.code === "VERSION_CONFLICT") {
          editorStore.getState().markVersionConflict(result.serverScene)
          return
        }

        editorStore.getState().markCloudSyncFailed(result.error)
      } catch {
        editorStore
          .getState()
          .markCloudSyncFailed(
            "Could not reach server. Changes are safe locally."
          )
      } finally {
        isCloudSyncInFlightRef.current = false
        if (resyncQueuedAfterInFlightRef.current) {
          resyncQueuedAfterInFlightRef.current = false
          if (
            isDirtyRef.current &&
            editorStore.getState().conflictSnapshot === null
          ) {
            void pushDirtySceneToCloud()
          }
        }
      }
    },
    [board.slug, editorStore, persistSnapshotToIndexedDB, router]
  )

  const scheduleLocalAndIdleCloudPersistence = useCallback(
    (nextSnapshot: MutableSceneSnapshot) => {
      latestSnapshotRef.current = nextSnapshot
      isDirtyRef.current = true
      editorStore.getState().markDirtyLocalDraft()

      if (localSaveTimerRef.current !== null) {
        clearTimeout(localSaveTimerRef.current)
      }
      localSaveTimerRef.current = setTimeout(() => {
        localSaveTimerRef.current = null
        const current = latestSnapshotRef.current
        if (current) {
          void persistSnapshotToIndexedDB(
            current,
            true,
            serverVersionRef.current
          )
        }
      }, LOCAL_SAVE_DEBOUNCE_MS)

      if (cloudIdleTimerRef.current !== null) {
        clearTimeout(cloudIdleTimerRef.current)
      }
      cloudIdleTimerRef.current = setTimeout(() => {
        cloudIdleTimerRef.current = null
        void pushDirtySceneToCloud()
      }, CLOUD_IDLE_SYNC_DEBOUNCE_MS)
    },
    [editorStore, persistSnapshotToIndexedDB, pushDirtySceneToCloud]
  )

  useEffect(() => {
    let isCancelled = false

    async function hydrateInitialBoardScene() {
      const onlineNow =
        typeof navigator === "undefined" ? true : navigator.onLine
      editorStore.getState().setOnlineStatus(onlineNow)

      const serverElements = parsePersistedCanvasElements(board.scene.elements)
      const serverSettings = parseCanvasSceneSettings(
        board.scene.settings,
        board.canvasTheme
      )
      const localDraft = await readLocalBoardDraft(board.id)

      if (isCancelled) {
        return
      }

      const dirtyLocalDraft = localDraft?.isDirty ? localDraft : null
      const hasCloudConflict =
        dirtyLocalDraft !== null &&
        board.scene.version > dirtyLocalDraft.baseVersion

      let chosenElements: ExcalidrawSceneElements
      let chosenPersistedElements: PersistedCanvasElement[]
      let chosenSettings: CanvasSceneSettings
      let chosenBoardName: string
      let chosenCanvasTheme: CanvasSurface
      let chosenBoardMode: BoardMode
      let shouldSyncCatchUpImmediately = false
      let conflictSnapshot: CloudConflictSnapshot | null = null

      if (dirtyLocalDraft !== null) {
        chosenPersistedElements = dirtyLocalDraft.elements
        chosenElements = restorePersistedElementsForExcalidraw(
          dirtyLocalDraft.elements
        )
        chosenSettings = dirtyLocalDraft.settings
        chosenBoardName = dirtyLocalDraft.boardName
        chosenCanvasTheme = dirtyLocalDraft.canvasTheme
        chosenBoardMode = dirtyLocalDraft.boardMode
        serverVersionRef.current = dirtyLocalDraft.baseVersion
        isDirtyRef.current = true

        if (hasCloudConflict) {
          conflictSnapshot = {
            boardName: board.name,
            canvasTheme: serverSettings.theme,
            boardMode: serverSettings.boardMode,
            elements: serverElements,
            settings: serverSettings,
            version: board.scene.version,
            updatedAt: board.scene.updatedAt,
          }
        } else {
          shouldSyncCatchUpImmediately = onlineNow
        }
      } else {
        const shouldSeedStarterPreset =
          serverElements.length === 0 &&
          board.scene.version === 1 &&
          board.sketchPreset !== "BLANK"

        if (shouldSeedStarterPreset) {
          const starterSkeletons = buildStarterPresetSkeletons(
            board.sketchPreset
          )
          chosenElements = convertToExcalidrawElements(starterSkeletons)
          chosenPersistedElements =
            serializeActiveElementsForStorage(chosenElements)
        } else {
          chosenPersistedElements = serverElements
          chosenElements = restorePersistedElementsForExcalidraw(serverElements)
        }

        chosenSettings = serverSettings
        chosenBoardName = board.name
        chosenCanvasTheme = serverSettings.theme
        chosenBoardMode = serverSettings.boardMode
        serverVersionRef.current = board.scene.version
        isDirtyRef.current = shouldSeedStarterPreset
      }

      const initialSceneVersion = getSceneVersion(chosenElements)
      const initialFingerprint = buildBoardSceneFingerprint({
        sceneVersion: initialSceneVersion,
        boardName: chosenBoardName,
        canvasTheme: chosenCanvasTheme,
        boardMode: chosenBoardMode,
        settings: chosenSettings,
      })

      latestSnapshotRef.current = {
        elements: chosenPersistedElements,
        settings: chosenSettings,
        boardName: chosenBoardName,
        canvasTheme: chosenCanvasTheme,
        boardMode: chosenBoardMode,
        sceneVersion: initialSceneVersion,
        fingerprint: initialFingerprint,
      }

      if (!isDirtyRef.current) {
        lastCloudSyncedFingerprintRef.current = initialFingerprint
      }

      editorStore.getState().hydrateFromSyncCheck({
        boardName: chosenBoardName,
        canvasTheme: chosenCanvasTheme,
        boardMode: chosenBoardMode,
        serverVersion: board.scene.version,
        lastSyncedAt: board.scene.updatedAt,
        isDirty: isDirtyRef.current,
        syncStatus: conflictSnapshot
          ? "conflict"
          : isDirtyRef.current
            ? onlineNow
              ? "saved-local"
              : "offline"
            : onlineNow
              ? "synced"
              : "offline",
        conflictSnapshot,
      })

      await persistSnapshotToIndexedDB(
        latestSnapshotRef.current,
        isDirtyRef.current,
        serverVersionRef.current
      )

      setHydratedInitialData({
        elements: chosenElements,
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
      })

      if (shouldSyncCatchUpImmediately) {
        void pushDirtySceneToCloud()
      }
    }

    void hydrateInitialBoardScene()

    return () => {
      isCancelled = true
    }
  }, [
    board.canvasTheme,
    board.id,
    board.name,
    board.scene.elements,
    board.scene.settings,
    board.scene.updatedAt,
    board.scene.version,
    board.sketchPreset,
    editorStore,
    persistSnapshotToIndexedDB,
    pushDirtySceneToCloud,
  ])

  useEffect(() => {
    function handleOnline() {
      editorStore.getState().setOnlineStatus(true)
      if (
        isDirtyRef.current &&
        editorStore.getState().conflictSnapshot === null
      ) {
        void pushDirtySceneToCloud()
      }
    }

    function handleOffline() {
      editorStore.getState().setOnlineStatus(false)
    }

    function flushDirtyStateBeforeLeave() {
      const currentSnapshot = latestSnapshotRef.current
      if (!currentSnapshot || !isDirtyRef.current) {
        return
      }

      void persistSnapshotToIndexedDB(
        currentSnapshot,
        true,
        serverVersionRef.current
      )
      void pushDirtySceneToCloud({ keepalive: true })
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") {
        flushDirtyStateBeforeLeave()
      }
    }

    function handleSaveShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault()
        const currentSnapshot = latestSnapshotRef.current
        if (currentSnapshot && isDirtyRef.current) {
          void persistSnapshotToIndexedDB(
            currentSnapshot,
            true,
            serverVersionRef.current
          )
        }
        void pushDirtySceneToCloud()
      }
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)
    window.addEventListener("pagehide", flushDirtyStateBeforeLeave)
    document.addEventListener("visibilitychange", handleVisibilityChange)
    window.addEventListener("keydown", handleSaveShortcut)

    return () => {
      clearScheduledTimers()
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
      window.removeEventListener("pagehide", flushDirtyStateBeforeLeave)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      window.removeEventListener("keydown", handleSaveShortcut)
    }
  }, [
    clearScheduledTimers,
    editorStore,
    persistSnapshotToIndexedDB,
    pushDirtySceneToCloud,
  ])

  const registerExcalidrawApi = useCallback((api: ExcalidrawImperativeAPI) => {
    excalidrawApiRef.current = api
  }, [])

  const handleExcalidrawSceneChange = useCallback(
    (elements: ExcalidrawSceneElements, appState: AppState) => {
      if (isApplyingExternalSceneRef.current) {
        return
      }

      const previousSnapshot = latestSnapshotRef.current
      const { boardName, canvasTheme, boardMode } = editorStore.getState()
      const nextSettings = extractPersistableSceneSettings(
        appState,
        canvasTheme,
        boardMode
      )
      const nextSceneVersion = getSceneVersion(elements)
      const nextFingerprint = buildBoardSceneFingerprint({
        sceneVersion: nextSceneVersion,
        boardName,
        canvasTheme,
        boardMode,
        settings: nextSettings,
      })

      if (
        previousSnapshot &&
        nextFingerprint === previousSnapshot.fingerprint
      ) {
        previousSnapshot.settings = nextSettings
        return
      }

      if (
        !isDirtyRef.current &&
        nextFingerprint === lastCloudSyncedFingerprintRef.current
      ) {
        return
      }

      scheduleLocalAndIdleCloudPersistence({
        elements: serializeActiveElementsForStorage(elements),
        settings: nextSettings,
        boardName,
        canvasTheme,
        boardMode,
        sceneVersion: nextSceneVersion,
        fingerprint: nextFingerprint,
      })
    },
    [editorStore, scheduleLocalAndIdleCloudPersistence]
  )

  const changeBoardCanvasTheme = useCallback(
    (nextSurface: CanvasSurface) => {
      const currentSnapshot = latestSnapshotRef.current
      if (!currentSnapshot || currentSnapshot.canvasTheme === nextSurface) {
        return
      }

      editorStore.getState().setCanvasTheme(nextSurface)

      const nextSettings: CanvasSceneSettings = {
        ...currentSnapshot.settings,
        theme: nextSurface,
        viewBackgroundColor: "transparent",
      }

      excalidrawApiRef.current?.updateScene({
        appState: {
          viewBackgroundColor: "transparent",
        },
        captureUpdate: CaptureUpdateAction.NEVER,
      })

      scheduleLocalAndIdleCloudPersistence({
        ...currentSnapshot,
        canvasTheme: nextSurface,
        settings: nextSettings,
        fingerprint: buildBoardSceneFingerprint({
          sceneVersion: currentSnapshot.sceneVersion,
          boardName: currentSnapshot.boardName,
          canvasTheme: nextSurface,
          boardMode: currentSnapshot.boardMode,
          settings: nextSettings,
        }),
      })
    },
    [editorStore, scheduleLocalAndIdleCloudPersistence]
  )

  const changeBoardMode = useCallback(
    (nextMode: BoardMode) => {
      const currentSnapshot = latestSnapshotRef.current
      if (!currentSnapshot || currentSnapshot.boardMode === nextMode) {
        return
      }

      editorStore.getState().setBoardMode(nextMode)

      const nextSettings: CanvasSceneSettings = {
        ...currentSnapshot.settings,
        boardMode: nextMode,
        viewBackgroundColor: "transparent",
      }

      excalidrawApiRef.current?.updateScene({
        appState: {
          viewBackgroundColor: "transparent",
        },
        captureUpdate: CaptureUpdateAction.NEVER,
      })

      scheduleLocalAndIdleCloudPersistence({
        ...currentSnapshot,
        boardMode: nextMode,
        settings: nextSettings,
        fingerprint: buildBoardSceneFingerprint({
          sceneVersion: currentSnapshot.sceneVersion,
          boardName: currentSnapshot.boardName,
          canvasTheme: currentSnapshot.canvasTheme,
          boardMode: nextMode,
          settings: nextSettings,
        }),
      })
    },
    [editorStore, scheduleLocalAndIdleCloudPersistence]
  )

  const commitBoardRename = useCallback(
    (rawTitle: string) => {
      const normalizedTitle =
        rawTitle.trim().slice(0, BOARD_NAME_MAX_LENGTH) || DEFAULT_BOARD_NAME
      const currentSnapshot = latestSnapshotRef.current

      editorStore.getState().setBoardName(normalizedTitle)

      if (!currentSnapshot || currentSnapshot.boardName === normalizedTitle) {
        return
      }

      scheduleLocalAndIdleCloudPersistence({
        ...currentSnapshot,
        boardName: normalizedTitle,
        fingerprint: buildBoardSceneFingerprint({
          sceneVersion: currentSnapshot.sceneVersion,
          boardName: normalizedTitle,
          canvasTheme: currentSnapshot.canvasTheme,
          boardMode: currentSnapshot.boardMode,
          settings: currentSnapshot.settings,
        }),
      })
    },
    [editorStore, scheduleLocalAndIdleCloudPersistence]
  )

  const triggerManualCloudSync = useCallback(() => {
    const currentSnapshot = latestSnapshotRef.current
    if (currentSnapshot && isDirtyRef.current) {
      void persistSnapshotToIndexedDB(
        currentSnapshot,
        true,
        serverVersionRef.current
      )
    }
    void pushDirtySceneToCloud()
  }, [persistSnapshotToIndexedDB, pushDirtySceneToCloud])

  const resolveConflictWithLocalDraft = useCallback(() => {
    const conflict = editorStore.getState().conflictSnapshot
    if (conflict) {
      serverVersionRef.current = conflict.version
    }
    editorStore.getState().clearConflictSnapshot()
    void pushDirtySceneToCloud({ forceOverwrite: true })
  }, [editorStore, pushDirtySceneToCloud])

  const resolveConflictWithCloudScene = useCallback(async () => {
    const conflict = editorStore.getState().conflictSnapshot
    if (!conflict) {
      return
    }

    clearScheduledTimers()
    isApplyingExternalSceneRef.current = true

    try {
      const restoredElements = restorePersistedElementsForExcalidraw(
        conflict.elements
      )

      excalidrawApiRef.current?.updateScene({
        elements: restoredElements,
        appState: {
          viewBackgroundColor: conflict.settings.viewBackgroundColor,
          gridModeEnabled: conflict.settings.gridModeEnabled,
          zenModeEnabled: conflict.settings.zenModeEnabled,
        },
        captureUpdate: CaptureUpdateAction.NEVER,
      })

      const restoredSceneVersion = getSceneVersion(restoredElements)
      const restoredFingerprint = buildBoardSceneFingerprint({
        sceneVersion: restoredSceneVersion,
        boardName: conflict.boardName,
        canvasTheme: conflict.canvasTheme,
        boardMode: conflict.boardMode,
        settings: conflict.settings,
      })

      serverVersionRef.current = conflict.version
      isDirtyRef.current = false
      lastCloudSyncedFingerprintRef.current = restoredFingerprint

      latestSnapshotRef.current = {
        elements: conflict.elements,
        settings: conflict.settings,
        boardName: conflict.boardName,
        canvasTheme: conflict.canvasTheme,
        boardMode: conflict.boardMode,
        sceneVersion: restoredSceneVersion,
        fingerprint: restoredFingerprint,
      }

      editorStore.getState().hydrateFromSyncCheck({
        boardName: conflict.boardName,
        canvasTheme: conflict.canvasTheme,
        boardMode: conflict.boardMode,
        serverVersion: conflict.version,
        lastSyncedAt: conflict.updatedAt,
        isDirty: false,
        syncStatus: editorStore.getState().isOnline ? "synced" : "offline",
        conflictSnapshot: null,
      })

      await persistSnapshotToIndexedDB(
        latestSnapshotRef.current,
        false,
        conflict.version
      )
    } finally {
      isApplyingExternalSceneRef.current = false
    }
  }, [clearScheduledTimers, editorStore, persistSnapshotToIndexedDB])

  return {
    hydratedInitialData,
    registerExcalidrawApi,
    handleExcalidrawSceneChange,
    changeBoardCanvasTheme,
    changeBoardMode,
    commitBoardRename,
    triggerManualCloudSync,
    resolveConflictWithLocalDraft,
    resolveConflictWithCloudScene,
  }
}
