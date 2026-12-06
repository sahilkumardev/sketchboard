import type { CanvasTheme, Prisma, SketchPreset } from "@/generated/client";

export const BOARD_TITLE_MIN_LENGTH = 1;
export const BOARD_TITLE_MAX_LENGTH = 80;
export const DEFAULT_BOARD_TITLE = "Untitled board";
export const WORKSPACE_ROOT_PATH = "/organization";
export const SKETCHBOARD_GITHUB_URL =
  "https://github.com/sahilkumardev/sketchboard";

export type CanvasSurface = "DOT" | "GRID" | "PLAIN";
export type BoardMode = "LIGHT" | "DARK" | "GREEN";
export type BoardSortOption = "recent" | "updated" | "name" | "newest";

export const CANVAS_SURFACE_OPTIONS: readonly {
  value: CanvasSurface;
  label: string;
}[] = [
  { value: "DOT", label: "Dot" },
  { value: "GRID", label: "Grid" },
  { value: "PLAIN", label: "Plain" },
] as const;

export const BOARD_MODE_OPTIONS: readonly {
  value: BoardMode;
  label: string;
}[] = [
  { value: "LIGHT", label: "Light" },
  { value: "DARK", label: "Dark" },
  { value: "GREEN", label: "Chalkboard" },
] as const;

export const STARTER_LAYOUT_OPTIONS: readonly {
  value: SketchPreset;
  label: string;
  description: string;
}[] = [
  {
    value: "BLANK",
    label: "Blank canvas",
    description: "Empty infinite board ready for freeform drawing.",
  },
  {
    value: "ARCHITECTURE",
    label: "Architecture",
    description: "Client, API gateway, database, and worker queue.",
  },
  {
    value: "WIREFRAME",
    label: "Wireframe",
    description: "App frame, navigation bar, and content blocks.",
  },
  {
    value: "FLOWCHART",
    label: "Flowchart",
    description: "Decision diamond with branched step nodes.",
  },
  {
    value: "MINDMAP",
    label: "Mind map",
    description: "Central topic radiating out to four subtopics.",
  },
] as const;

export const BOARD_SORT_OPTIONS: readonly {
  value: BoardSortOption;
  label: string;
}[] = [
  { value: "recent", label: "Last accessed" },
  { value: "updated", label: "Recently updated" },
  { value: "name", label: "Name (A–Z)" },
  { value: "newest", label: "Newest first" },
] as const;

export const BOARD_SORT_LABELS: Record<BoardSortOption, string> = {
  recent: "Last accessed",
  updated: "Recently updated",
  name: "Name (A–Z)",
  newest: "Newest first",
};

export interface BoardItem {
  id: string;
  title: string;
  organizationId: string;
  createdById: string | null;
  createdByName: string | null;
  canvasTheme: CanvasTheme;
  sketchPreset: SketchPreset;
  elementsCount: number;
  lastAccessedAt: string;
  trashedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BoardEditorData {
  id: string;
  title: string;
  organizationId: string;
  organizationName: string;
  canvasTheme: CanvasTheme;
  sketchPreset: SketchPreset;
  elementsCount: number;
  trashedAt: string | null;
  updatedAt: string;
  cloudFileIds: string[];
  scene: {
    elements: Prisma.JsonValue;
    settings: Prisma.JsonValue;
    version: number;
    updatedAt: string;
  };
}

export interface OrganizationBoardsData {
  organizationId: string | null;
  activeBoards: BoardItem[];
  trashedBoards: BoardItem[];
}

export type BoardActionResult =
  | {
      ok: true;
      boardId: string;
      board?: BoardItem;
      message: string;
    }
  | {
      ok: false;
      error: string;
    };

const BOARD_NAME_COLLATOR = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

const BOARD_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function buildBoardHref(boardId: string): `/boards/${string}` {
  return `/boards/${boardId}`;
}

export function normalizeBoardTitle(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

export function validateBoardTitle(value: string): string | null {
  const normalized = normalizeBoardTitle(value);

  if (normalized.length < BOARD_TITLE_MIN_LENGTH) {
    return "Enter a board name.";
  }

  if (normalized.length > BOARD_TITLE_MAX_LENGTH) {
    return `Board name must be ${BOARD_TITLE_MAX_LENGTH} characters or fewer.`;
  }

  return null;
}

export function filterBoardsByQuery(
  boards: readonly BoardItem[],
  query: string,
): BoardItem[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return [...boards];
  }

  return boards.filter((board) => board.title.toLowerCase().includes(trimmed));
}

export function sortBoards(
  boards: readonly BoardItem[],
  sort: BoardSortOption,
): BoardItem[] {
  const copy = [...boards];

  copy.sort((a, b) => {
    switch (sort) {
      case "recent":
        return (
          Date.parse(b.lastAccessedAt) - Date.parse(a.lastAccessedAt) ||
          Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
        );
      case "updated":
        return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
      case "newest":
        return Date.parse(b.createdAt) - Date.parse(a.createdAt);
      case "name":
        return (
          BOARD_NAME_COLLATOR.compare(a.title, b.title) ||
          Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
        );
      default:
        return 0;
    }
  });

  return copy;
}

export function formatBoardTimestamp(isoDate: string): string {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) {
    return "";
  }

  return BOARD_DATE_FORMATTER.format(new Date(timestamp));
}
