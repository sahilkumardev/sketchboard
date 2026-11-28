import type { CanvasTheme, Prisma, SketchPreset } from "@/generated/client"

export type NavSection = "all" | "recent" | "trash" | "shared" | "starred"
export type ViewMode = "list" | "grid"
export type SortOption = "updated" | "name"
export type CanvasSurface = "DOT" | "GRID" | "PLAIN"
export type BoardMode = "LIGHT" | "DARK" | "GREEN"

export interface WorkspaceBoardSummary {
  id: string
  slug: string
  name: string
  canvasTheme: CanvasTheme
  sketchPreset: SketchPreset
  elementsCount: number
  deletedAt: string | null
  updatedAt: string
}

export interface WorkspaceOrganizationSummary {
  id: string
  name: string
  initials: string
  memberCount: number
}

export interface WorkspaceUserSummary {
  name: string
  initials: string
  roleLabel: string
}

export interface WorkspaceDashboardData {
  user: WorkspaceUserSummary
  activeOrganizationId: string
  organizations: WorkspaceOrganizationSummary[]
  boards: WorkspaceBoardSummary[]
}

export interface AuthorizedWorkspaceBoard {
  id: string
  slug: string
  name: string
  organizationId: string
  organizationName: string
  canvasTheme: CanvasTheme
  sketchPreset: SketchPreset
  elementsCount: number
  deletedAt: string | null
  updatedAt: string
  cloudFileIds: string[]
  scene: {
    elements: Prisma.JsonValue
    settings: Prisma.JsonValue
    version: number
    updatedAt: string
  }
}

export interface CreateBoardInput {
  name?: string
  canvasTheme?: CanvasSurface
  sketchPreset?: SketchPreset
}

export interface BoardReference {
  id: string
  slug: string
  name: string
}

export type ServerActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string }
