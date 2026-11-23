import { z } from "zod"

// Safe to import from both server and client code: no server-only APIs here.

export const MAX_WORKSPACES_PER_ORGANIZATION = 25

// 3-32 characters: lowercase letters, numbers and hyphens, starting and ending
// with a letter or number. This is also the workspace URL: /w/<slug>.
const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/
const COMBINING_MARKS = /[\u0300-\u036f]/g
const NON_SLUG_CHARS = /[^a-z0-9]+/g
const EDGE_HYPHENS = /^-+|-+$/g
const TRAILING_HYPHENS = /-+$/g

export const workspaceSlugSchema = z.string().regex(SLUG_PATTERN)

export const createWorkspaceSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Use at least 3 characters.")
    .max(40, "Use at most 40 characters."),
})

export const deleteWorkspaceSchema = z.object({
  workspaceId: z.string().min(1),
})

export interface WorkspaceSummary {
  id: string
  slug: string
  name: string
  /** True when the signed-in user may delete this workspace. */
  canManage: boolean
}

export type ActionResult<T extends object = object> =
  | ({ ok: true } & T)
  | { ok: false; error: string }

/** "Design Notes!" -> "design-notes". Empty for names with no a-z or 0-9. */
export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(COMBINING_MARKS, "")
    .toLowerCase()
    .replace(NON_SLUG_CHARS, "-")
    .replace(EDGE_HYPHENS, "")
    .slice(0, 32)
    .replace(TRAILING_HYPHENS, "")
}

/** Better Auth stores roles as a comma-separated string. */
export function canManageRole(role: string | null | undefined): boolean {
  return (role ?? "")
    .split(",")
    .some((part) => part.trim() === "owner" || part.trim() === "admin")
}

/** Storage id (IndexedDB) of a workspace's scene on this device. */
export function workspaceSceneId(workspaceId: string): string {
  return `ws:${workspaceId}`
}
