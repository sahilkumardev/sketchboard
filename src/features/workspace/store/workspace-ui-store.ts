import { createStore, type StoreApi } from "zustand/vanilla"

import type {
  NavSection,
  SortOption,
  ViewMode,
} from "@/features/workspace/lib/types"
import type { SketchPreset } from "@/generated/client"

export interface WorkspaceToastNotification {
  id: number
  message: string
}

export interface WorkspaceUIState {
  activeSection: NavSection
  searchQuery: string
  viewMode: ViewMode
  sortBy: SortOption
  isMobileNavOpen: boolean
  pendingCreateBoardPreset: SketchPreset | null
  toastNotification: WorkspaceToastNotification | null
  selectSection: (section: NavSection) => void
  setSearchQuery: (query: string) => void
  setViewMode: (mode: ViewMode) => void
  setSortBy: (sortBy: SortOption) => void
  openMobileNav: () => void
  closeMobileNav: () => void
  openCreateBoardPrompt: (preset?: SketchPreset) => void
  closeCreateBoardPrompt: () => void
  showToast: (message: string) => void
  clearToast: () => void
}

export type WorkspaceUIStore = StoreApi<WorkspaceUIState>

export function createWorkspaceUIStore(): WorkspaceUIStore {
  let nextToastId = 0

  return createStore<WorkspaceUIState>((set) => ({
    activeSection: "all",
    searchQuery: "",
    viewMode: "list",
    sortBy: "updated",
    isMobileNavOpen: false,
    pendingCreateBoardPreset: null,
    toastNotification: null,

    selectSection: (activeSection) =>
      set({ activeSection, isMobileNavOpen: false }),
    setSearchQuery: (searchQuery) => set({ searchQuery }),
    setViewMode: (viewMode) => set({ viewMode }),
    setSortBy: (sortBy) => set({ sortBy }),
    openMobileNav: () => set({ isMobileNavOpen: true }),
    closeMobileNav: () => set({ isMobileNavOpen: false }),
    openCreateBoardPrompt: (preset = "BLANK") =>
      set({ pendingCreateBoardPreset: preset, isMobileNavOpen: false }),
    closeCreateBoardPrompt: () => set({ pendingCreateBoardPreset: null }),
    showToast: (message) => {
      nextToastId += 1
      set({ toastNotification: { id: nextToastId, message } })
    },
    clearToast: () => set({ toastNotification: null }),
  }))
}
