import type {
  BoardMode,
  CanvasSurface,
  NavSection,
  SortOption,
} from "@/features/workspace/lib/types"
import type { SketchPreset } from "@/generated/client"

export const WORKSPACE_ROOT_PATH = "/workspace"

export function buildWorkspaceBoardHref(boardSlug: string): string {
  return `${WORKSPACE_ROOT_PATH}/${encodeURIComponent(boardSlug)}`
}

export const ACTIVE_BOARD_LIMIT = 10
export const RECENT_BOARDS_LIMIT = 4
export const BOARD_NAME_MAX_LENGTH = 80
export const BOARD_SLUG_MAX_LENGTH = 96
export const DEFAULT_BOARD_NAME = "Untitled Sketchboard"

export const KEYBOARD_FOCUS_OUTLINE =
  "outline-none focus-visible:border-foreground"

export const SECTION_LABELS: Record<NavSection, string> = {
  all: "All Boards",
  recent: "Recent Boards",
  trash: "Trash",
  shared: "Shared",
  starred: "Starred",
}

export const SORT_OPTIONS: readonly { value: SortOption; label: string }[] = [
  { value: "updated", label: "Last edited" },
  { value: "name", label: "Alphabetical" },
]

export const CANVAS_SURFACE_OPTIONS: readonly {
  value: CanvasSurface
  label: string
}[] = [
  { value: "DOT", label: "Dot Grid" },
  { value: "GRID", label: "Square" },
  { value: "PLAIN", label: "Plain" },
]

export const BOARD_MODE_OPTIONS: readonly {
  value: BoardMode
  label: string
}[] = [
  { value: "LIGHT", label: "Light" },
  { value: "DARK", label: "Dark" },
  { value: "GREEN", label: "Green" },
]

export const STARTER_LAYOUT_OPTIONS: readonly {
  value: Exclude<SketchPreset, "BLANK">
  label: string
  subtitle: string
}[] = [
  {
    value: "ARCHITECTURE",
    label: "System Architecture",
    subtitle: "Services, DB & queue",
  },
  {
    value: "WIREFRAME",
    label: "UI Wireframe",
    subtitle: "App layout & panels",
  },
  {
    value: "FLOWCHART",
    label: "Flowchart",
    subtitle: "Decision branches",
  },
  {
    value: "MINDMAP",
    label: "Mindmap",
    subtitle: "Central topic & nodes",
  },
]
