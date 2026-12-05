import { createStore, type StoreApi } from "zustand/vanilla";

import type { BoardMode, CanvasSurface } from "@/boards/lib/board-types";

export type GuestSaveStatus = "hydrating" | "empty" | "saving" | "saved-local";
export type GuestHandoffStatus = "idle" | "saving" | "error";

export interface GuestEditorUIState {
  canvasTheme: CanvasSurface;
  boardMode: BoardMode;
  hasElements: boolean;
  saveStatus: GuestSaveStatus;
  isSaveDialogOpen: boolean;
  handoffStatus: GuestHandoffStatus;
  handoffError: string | null;
  setCanvasTheme: (surface: CanvasSurface) => void;
  setBoardMode: (mode: BoardMode) => void;
  markLocalSavePending: (hasElements: boolean) => void;
  markLocalSaveCompleted: (hasElements: boolean) => void;
  openSaveDialog: () => void;
  closeSaveDialog: () => void;
  markHandoffStarted: () => void;
  markHandoffFailed: (message: string) => void;
  hydrateGuestState: (params: {
    canvasTheme: CanvasSurface;
    boardMode: BoardMode;
    hasElements: boolean;
    openSaveDialog: boolean;
  }) => void;
}

export type GuestEditorStore = StoreApi<GuestEditorUIState>;

export function createGuestEditorStore(): GuestEditorStore {
  return createStore<GuestEditorUIState>((set) => ({
    canvasTheme: "DOT",
    boardMode: "LIGHT",
    hasElements: false,
    saveStatus: "hydrating",
    isSaveDialogOpen: false,
    handoffStatus: "idle",
    handoffError: null,

    setCanvasTheme: (canvasTheme) => set({ canvasTheme }),
    setBoardMode: (boardMode) => set({ boardMode }),
    markLocalSavePending: (hasElements) =>
      set({
        hasElements,
        saveStatus: hasElements ? "saving" : "empty",
      }),
    markLocalSaveCompleted: (hasElements) =>
      set({
        hasElements,
        saveStatus: hasElements ? "saved-local" : "empty",
      }),
    openSaveDialog: () =>
      set({
        isSaveDialogOpen: true,
        handoffStatus: "idle",
        handoffError: null,
      }),
    closeSaveDialog: () =>
      set((state) =>
        state.handoffStatus === "saving"
          ? state
          : {
              isSaveDialogOpen: false,
              handoffStatus: "idle",
              handoffError: null,
            },
      ),
    markHandoffStarted: () =>
      set({
        handoffStatus: "saving",
        handoffError: null,
      }),
    markHandoffFailed: (handoffError) =>
      set({
        handoffStatus: "error",
        handoffError,
      }),
    hydrateGuestState: ({
      canvasTheme,
      boardMode,
      hasElements,
      openSaveDialog,
    }) =>
      set({
        canvasTheme,
        boardMode,
        hasElements,
        saveStatus: hasElements ? "saved-local" : "empty",
        isSaveDialogOpen: openSaveDialog,
      }),
  }));
}
