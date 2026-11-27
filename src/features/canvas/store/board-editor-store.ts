import { createStore, type StoreApi } from "zustand/vanilla"

import type {
  BoardSyncStatus,
  CloudConflictSnapshot,
} from "@/features/canvas/lib/canvas-scene-types"
import type { AuthorizedWorkspaceBoard } from "@/features/workspace/lib/types"
import type { CanvasTheme } from "@/generated/client"

export interface BoardEditorUIState {
  boardName: string
  canvasTheme: CanvasTheme
  syncStatus: BoardSyncStatus
  serverVersion: number
  lastSyncedAt: string
  isOnline: boolean
  isDirty: boolean
  syncErrorMessage: string | null
  conflictSnapshot: CloudConflictSnapshot | null
  setBoardName: (name: string) => void
  setCanvasTheme: (theme: CanvasTheme) => void
  setOnlineStatus: (isOnline: boolean) => void
  markDirtyLocalDraft: () => void
  markCloudSyncStarted: () => void
  markCloudSyncSucceeded: (params: {
    version: number
    updatedAt: string
    stillDirty: boolean
  }) => void
  markCloudSyncFailed: (message: string) => void
  markVersionConflict: (serverScene: CloudConflictSnapshot) => void
  clearConflictSnapshot: () => void
  hydrateFromSyncCheck: (params: {
    boardName: string
    canvasTheme: CanvasTheme
    serverVersion: number
    lastSyncedAt: string
    isDirty: boolean
    syncStatus: BoardSyncStatus
    conflictSnapshot: CloudConflictSnapshot | null
  }) => void
}

export type BoardEditorStore = StoreApi<BoardEditorUIState>

export function createBoardEditorStore(
  initialBoard: AuthorizedWorkspaceBoard
): BoardEditorStore {
  return createStore<BoardEditorUIState>((set) => ({
    boardName: initialBoard.name,
    canvasTheme: initialBoard.canvasTheme,
    syncStatus: "hydrating",
    serverVersion: initialBoard.scene.version,
    lastSyncedAt: initialBoard.scene.updatedAt,
    isOnline: true,
    isDirty: false,
    syncErrorMessage: null,
    conflictSnapshot: null,

    setBoardName: (boardName) => set({ boardName }),
    setCanvasTheme: (canvasTheme) => set({ canvasTheme }),
    setOnlineStatus: (isOnline) =>
      set((state) => ({
        isOnline,
        syncStatus:
          !isOnline && state.syncStatus !== "conflict"
            ? "offline"
            : isOnline && state.syncStatus === "offline"
              ? state.isDirty
                ? "saved-local"
                : "synced"
              : state.syncStatus,
      })),

    markDirtyLocalDraft: () =>
      set((state) => ({
        isDirty: true,
        syncErrorMessage: null,
        syncStatus:
          state.conflictSnapshot !== null
            ? "conflict"
            : state.isOnline
              ? "saved-local"
              : "offline",
      })),

    markCloudSyncStarted: () =>
      set({
        syncStatus: "syncing",
        syncErrorMessage: null,
      }),

    markCloudSyncSucceeded: ({ version, updatedAt, stillDirty }) =>
      set((state) => ({
        serverVersion: version,
        lastSyncedAt: updatedAt,
        isDirty: stillDirty,
        syncErrorMessage: null,
        conflictSnapshot: null,
        syncStatus: stillDirty
          ? state.isOnline
            ? "saved-local"
            : "offline"
          : "synced",
      })),

    markCloudSyncFailed: (message) =>
      set((state) => ({
        syncErrorMessage: message,
        syncStatus: state.isOnline ? "error" : "offline",
      })),

    markVersionConflict: (conflictSnapshot) =>
      set({
        conflictSnapshot,
        syncStatus: "conflict",
        syncErrorMessage: null,
      }),

    clearConflictSnapshot: () => set({ conflictSnapshot: null }),

    hydrateFromSyncCheck: (payload) =>
      set({
        ...payload,
        syncErrorMessage: null,
      }),
  }))
}
