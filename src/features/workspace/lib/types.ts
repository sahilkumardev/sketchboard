import type { CanvasTheme, SketchPreset } from "@/generated/client"

export type NavSection = "all" | "recent" | "trash" | "shared" | "starred"
export type ViewMode = "grid" | "list"
export type SortOption = "updated" | "name"

export interface WorkspaceBoardItem {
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
  memberCount: number
}

export interface WorkspaceUserSummary {
  name: string
  initials: string
  roleLabel: string
}

export interface WorkspaceDashboardData {
  user: WorkspaceUserSummary
  activeOrganization: WorkspaceOrganizationSummary
  organizations: WorkspaceOrganizationSummary[]
  boards: WorkspaceBoardItem[]
}

export interface CreateBoardInput {
  name: string
  canvasTheme: CanvasTheme
  sketchPreset: SketchPreset
}

export interface BoardRef {
  id: string
  slug: string
  name: string
}

export type ActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string }
