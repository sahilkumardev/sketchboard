import type { ExcalidrawProps } from "@excalidraw/excalidraw/types"
import {
  createStore,
  delMany,
  get,
  set,
  setMany,
  type UseStore,
} from "idb-keyval"
import { z } from "zod"

import { elementSchema } from "@/schemas/schems"

// Types are derived from Excalidraw's own onChange signature so they always
// match the installed version.
type ChangeHandler = NonNullable<ExcalidrawProps["onChange"]>

export type SceneChangeHandler = ChangeHandler
export type SceneElements = Parameters<ChangeHandler>[0]
export type SceneAppState = Parameters<ChangeHandler>[1]
export type SceneFiles = Parameters<ChangeHandler>[2]

/** Storage id of the default canvas at "/". Workspaces get their own ids. */
export const DEFAULT_SCENE_ID = "local-default"

const SCHEMA_VERSION = 1
const DB_NAME = "sketchspace"
const STORE_NAME = "scenes"

// Only the parts of appState worth restoring. Everything else (selection,
// open menus, tool state) should start fresh on every load.
const appStateSchema = z.object({
  viewBackgroundColor: z.string().optional(),
  scrollX: z.number().optional(),
  scrollY: z.number().optional(),
  zoom: z.object({ value: z.number() }).optional(),
  gridModeEnabled: z.boolean().optional(),
})

const fileSchema = z.looseObject({
  id: z.string(),
  mimeType: z.string(),
  dataURL: z.string(),
  created: z.number(),
})

const filesSchema = z.record(z.string(), fileSchema)

// Older records also carry a `sync` field. It is ignored (Zod strips unknown
// keys); sync state now lives under its own key, see SyncMeta below.
const sceneSchema = z.object({
  schemaVersion: z.literal(SCHEMA_VERSION),
  elements: z.array(elementSchema),
  appState: appStateSchema,
  updatedAt: z.number(),
})

// Written only by the sync engine, never by the drawing saver, so the two can
// never overwrite each other's changes.
const syncMetaSchema = z.object({
  /** The server version this device last pulled or pushed. */
  serverVersion: z.number().int().min(0),
  /** Last time this device was confirmed to match the server. */
  lastSyncedAt: z.number(),
  /** Last time this device pushed. Pushes are limited to one per hour. */
  lastPushedAt: z.number().nullable(),
  /** Fingerprint of the scene as the server has it. Different from the live
   * scene's fingerprint means there are local changes not yet synced. */
  syncedFingerprint: z.string(),
})

type StoredScene = z.infer<typeof sceneSchema>
type PersistedAppState = z.infer<typeof appStateSchema>

export type SyncMeta = z.infer<typeof syncMetaSchema>

export interface SceneSnapshot {
  elements: SceneElements
  appState: SceneAppState
  files: SceneFiles
}

export interface LoadedScene {
  elements: SceneElements
  appState: Partial<SceneAppState>
  files: SceneFiles
  updatedAt: number
}

export type LoadResult =
  | { status: "empty" }
  | { status: "error" }
  | { status: "ok"; scene: LoadedScene }

// Created lazily so importing this module never touches IndexedDB by itself.
let store: UseStore | undefined

function getStore(): UseStore {
  store ??= createStore(DB_NAME, STORE_NAME)
  return store
}

const sceneKey = (id: string) => `scene:${id}`
// Images live under their own key so a drawing change does not rewrite them.
const filesKey = (id: string) => `files:${id}`
const syncKey = (id: string) => `sync:${id}`
const corruptKey = (id: string) => `corrupt:${id}`

function pickAppState(appState: SceneAppState): PersistedAppState {
  return {
    viewBackgroundColor: appState.viewBackgroundColor,
    scrollX: appState.scrollX,
    scrollY: appState.scrollY,
    zoom: { value: appState.zoom.value },
    gridModeEnabled: appState.gridModeEnabled,
  }
}

export async function loadScene(id: string): Promise<LoadResult> {
  try {
    const [rawScene, rawFiles] = await Promise.all([
      get<unknown>(sceneKey(id), getStore()),
      get<unknown>(filesKey(id), getStore()),
    ])

    if (rawScene === undefined) {
      return { status: "empty" }
    }

    const scene = sceneSchema.safeParse(rawScene)
    const files = filesSchema.safeParse(rawFiles ?? {})

    if (!scene.success || !files.success) {
      // Keep the unreadable data for manual recovery instead of silently
      // overwriting it on the next save.
      await set(
        corruptKey(id),
        { scene: rawScene, files: rawFiles, at: Date.now() },
        getStore()
      )
      console.error(
        `[sketchspace] Saved scene "${id}" is unreadable. It was copied to "${corruptKey(id)}" and the canvas starts empty.`
      )
      return { status: "empty" }
    }

    return {
      status: "ok",
      scene: {
        elements: scene.data.elements as unknown as SceneElements,
        appState: scene.data.appState as Partial<SceneAppState>,
        files: files.data as unknown as SceneFiles,
        updatedAt: scene.data.updatedAt,
      },
    }
  } catch (error) {
    // A failed read is not the same as "nothing saved": the caller must not
    // save over data that may still be there.
    console.error("[sketchspace] Could not read the saved scene", error)
    return { status: "error" }
  }
}

export async function saveScene(
  id: string,
  snapshot: SceneSnapshot,
  options: { writeFiles: boolean }
): Promise<void> {
  const record: StoredScene = {
    schemaVersion: SCHEMA_VERSION,
    elements: snapshot.elements as unknown as StoredScene["elements"],
    appState: pickAppState(snapshot.appState),
    updatedAt: Date.now(),
  }

  const entries: [string, unknown][] = [[sceneKey(id), record]]

  if (options.writeFiles) {
    entries.push([filesKey(id), snapshot.files])
  }

  // One transaction: the scene and its images are never half-written.
  await setMany(entries, getStore())
}

/** null = this device has never synced this scene (or the record is unreadable). */
export async function loadSyncMeta(id: string): Promise<SyncMeta | null> {
  try {
    const raw = await get<unknown>(syncKey(id), getStore())

    if (raw === undefined) {
      return null
    }

    const parsed = syncMetaSchema.safeParse(raw)

    // An unreadable record is treated as "never synced", which is always safe:
    // the next sync merges with the server instead of overwriting it.
    return parsed.success ? parsed.data : null
  } catch (error) {
    console.error("[sketchspace] Could not read sync state", error)
    return null
  }
}

export async function saveSyncMeta(id: string, meta: SyncMeta): Promise<void> {
  try {
    await set(syncKey(id), meta, getStore())
  } catch (error) {
    console.error("[sketchspace] Could not save sync state", error)
  }
}

/** Removes a scene, its images, its sync state and any recovery copy. */
export async function deleteScene(id: string): Promise<void> {
  try {
    await delMany(
      [sceneKey(id), filesKey(id), syncKey(id), corruptKey(id)],
      getStore()
    )
  } catch (error) {
    console.error("[sketchspace] Could not delete the saved scene", error)
  }
}
