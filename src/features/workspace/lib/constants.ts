import type { NavSection, SortOption } from "@/features/workspace/lib/types"
import type { CanvasTheme, SketchPreset } from "@/generated/client"

export const WORKSPACE_PATH = "/workspace"

export function getBoardHref(slug: string): string {
  return `${WORKSPACE_PATH}/${slug}`
}

export const ACTIVE_BOARD_LIMIT = 10
export const RECENT_BOARDS_LIMIT = 4
export const BOARD_NAME_MAX_LENGTH = 80
export const DEFAULT_BOARD_NAME = "Untitled Sketchboard"

export const FOCUS_RING =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring"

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

export const CANVAS_THEME_OPTIONS: readonly {
  value: CanvasTheme
  label: string
}[] = [
  { value: "DOT", label: "Dot Grid" },
  { value: "GRID", label: "Square" },
  { value: "PLAIN", label: "Plain" },
  { value: "CHALKBOARD", label: "Green" },
]

export const SKETCH_PRESET_OPTIONS: readonly {
  value: SketchPreset
  label: string
}[] = [
  { value: "BLANK", label: "Blank Canvas" },
  { value: "ARCHITECTURE", label: "Architecture" },
  { value: "WIREFRAME", label: "UI Wireframe" },
  { value: "FLOWCHART", label: "Flowchart" },
  { value: "MINDMAP", label: "Mindmap" },
]

export const QUICK_START_TEMPLATES: readonly {
  id: string
  label: string
  subtitle: string
  preset: SketchPreset
  theme: CanvasTheme
}[] = [
  {
    id: "blank",
    label: "Blank Canvas",
    subtitle: "Dot grid",
    preset: "BLANK",
    theme: "DOT",
  },
  {
    id: "architecture",
    label: "System Architecture",
    subtitle: "Nodes & queues",
    preset: "ARCHITECTURE",
    theme: "GRID",
  },
  {
    id: "wireframe",
    label: "UI Wireframe",
    subtitle: "Frames & flows",
    preset: "WIREFRAME",
    theme: "PLAIN",
  },
  {
    id: "chalkboard",
    label: "Green Board",
    subtitle: "Chalk sketch",
    preset: "FLOWCHART",
    theme: "CHALKBOARD",
  },
]
