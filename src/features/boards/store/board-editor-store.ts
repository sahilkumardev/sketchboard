import { createStore, type StoreApi } from "zustand/vanilla";

import type {
  BoardEditorData,
  BoardMode,
  CanvasSurface,
} from "@/boards/lib/board-types";
import {
  type BoardSyncStatus,
  type CloudConflictSnapshot,
  parseCanvasSceneSettings,
} from "@/boards/lib/canvas-scene-types";

export interface BoardEditorUIState {
  boardTitle: string;
  canvasTheme: CanvasSurface;
  boardMode: BoardMode;
  syncStatus: BoardSyncStatus;
  serverVersion: number;
  lastSyncedAt: string;
  isOnline: boolean;
  isDirty: boolean;
  syncErrorMessage: string | null;
  conflictSnapshot: CloudConflictSnapshot | null;
  setBoardTitle: (title: string) => void;
  setCanvasTheme: (surface: CanvasSurface) => void;
  setBoardMode: (mode: BoardMode) => void;
  setOnlineStatus: (isOnline: boolean) => void;
  markDirtyLocalDraft: () => void;
  markCloudSyncStarted: () => void;
  markCloudSyncSucceeded: (params: {
    version: number;
    updatedAt: string;
    stillDirty: boolean;
  }) => void;
  markCloudSyncFailed: (message: string) => void;
  markVersionConflict: (serverScene: CloudConflictSnapshot) => void;
  clearConflictSnapshot: () => void;
  hydrateFromSyncCheck: (params: {
    boardTitle: string;
    canvasTheme: CanvasSurface;
    boardMode: BoardMode;
    serverVersion: number;
    lastSyncedAt: string;
    isDirty: boolean;
    syncStatus: BoardSyncStatus;
    conflictSnapshot: CloudConflictSnapshot | null;
  }) => void;
}

export type BoardEditorStore = StoreApi<BoardEditorUIState>;

export function createBoardEditorStore(
  initialBoard: BoardEditorData,
): BoardEditorStore {
  const initialSettings = parseCanvasSceneSettings(
    initialBoard.scene.settings,
    initialBoard.canvasTheme,
  );

  return createStore<BoardEditorUIState>((set) => ({
    boardTitle: initialBoard.title,
    canvasTheme: initialSettings.theme,
    boardMode: initialSettings.boardMode,
    syncStatus: "hydrating",
    serverVersion: initialBoard.scene.version,
    lastSyncedAt: initialBoard.scene.updatedAt,
    isOnline: true,
    isDirty: false,
    syncErrorMessage: null,
    conflictSnapshot: null,

    setBoardTitle: (boardTitle) => set({ boardTitle }),
    setCanvasTheme: (canvasTheme) => set({ canvasTheme }),
    setBoardMode: (boardMode) => set({ boardMode }),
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
  }));
}
