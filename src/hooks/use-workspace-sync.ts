import { CaptureUpdateAction, reconcileElements } from "@excalidraw/excalidraw"
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types"
import { useCallback, useEffect, useRef, useState } from "react"

import { downloadMissingFiles, uploadMissingFiles } from "@/lib/file-sync"
import { loadSyncMeta, type SyncMeta, saveSyncMeta } from "@/lib/scene-storage"
import { pullScene, pushScene } from "@/lib/sync-client"
import type { PutScene, SceneResponse } from "@/schemas/schems"

// A workspace pushes at most once per hour. It also pulls at open, on
// reconnect, before every push, on "Sync now", and when an hour has passed
// since it last confirmed it matched the server.
export const SYNC_INTERVAL_MS = 60 * 60 * 1000

const TICK_MS = 60 * 1000
const ERROR_BACKOFF_MS = 5 * 60 * 1000
const MAX_CONFLICT_RETRIES = 3

export type SyncStatus =
  | { kind: "idle" }
  | { kind: "syncing" }
  | { kind: "synced"; at: number }
  | { kind: "pending" }
  | { kind: "offline" }
  | { kind: "partial" }
  | { kind: "signed-out" }
  | { kind: "unavailable" }
  | { kind: "too-large" }
  | { kind: "error" }

type FailureReason =
  | "unauthorized"
  | "not-found"
  | "too-large"
  | "network"
  | "error"

type Settings = SceneResponse["settings"]
type SceneUpdate = Parameters<ExcalidrawImperativeAPI["updateScene"]>[0]
type RemoteElements = Parameters<typeof reconcileElements>[1]

interface FingerprintElement {
  version: number
  versionNonce?: number
}

interface LiveScene {
  elements: ReturnType<
    ExcalidrawImperativeAPI["getSceneElementsIncludingDeleted"]
  >
  settings: Settings
  /** Computed at read time: Excalidraw mutates elements in place, so it must
   * describe the snapshot that is about to be pushed, not a later state. */
  fingerprint: string
}

// Cheap, order-independent description of a scene. Every edit changes an
// element's version and nonce, so any change changes the fingerprint.
function fingerprint(
  elements: readonly FingerprintElement[],
  settings: Settings
): string {
  let versions = 0
  let nonces = 0

  for (const element of elements) {
    versions += element.version
    nonces += element.versionNonce ?? 0
  }

  return `${elements.length}:${versions}:${nonces}|${settings.viewBackgroundColor ?? ""}|${settings.gridModeEnabled ?? false}`
}

function readLive(api: ExcalidrawImperativeAPI): LiveScene {
  const elements = api.getSceneElementsIncludingDeleted()
  const appState = api.getAppState()
  const settings: Settings = {
    viewBackgroundColor: appState.viewBackgroundColor,
    gridModeEnabled: appState.gridModeEnabled,
  }

  return { elements, settings, fingerprint: fingerprint(elements, settings) }
}

function isDirty(live: LiveScene, meta: SyncMeta | null): boolean {
  if (!meta) {
    // Never synced: only worth pushing once something has been drawn.
    return live.elements.length > 0
  }

  return live.fingerprint !== meta.syncedFingerprint
}

// What to show once a cycle has finished. "partial" means some images were
// permanently refused by the server (too large, unsupported, over quota).
function settledStatus(
  dirty: boolean,
  at: number,
  rejectedImages: number
): SyncStatus {
  if (dirty) {
    return { kind: "pending" }
  }

  return rejectedImages > 0 ? { kind: "partial" } : { kind: "synced", at }
}

function isPushDue(meta: SyncMeta | null): boolean {
  return (
    !meta?.lastPushedAt || Date.now() - meta.lastPushedAt >= SYNC_INTERVAL_MS
  )
}

// Merge the server's scene into the open canvas. Remote updates are never
// undoable (NEVER), so Ctrl+Z cannot undo someone else's work.
function applyRemote(
  api: ExcalidrawImperativeAPI,
  remote: SceneResponse,
  localHasUnsyncedChanges: boolean
): void {
  const merged = reconcileElements(
    api.getSceneElementsIncludingDeleted(),
    remote.elements as unknown as RemoteElements,
    api.getAppState()
  )

  const update: SceneUpdate = {
    elements: merged,
    captureUpdate: CaptureUpdateAction.NEVER,
  }

  // If this device has unsynced changes, its own settings win and will be
  // pushed. Otherwise adopt the server's.
  if (!localHasUnsyncedChanges) {
    update.appState = {
      ...(remote.settings.viewBackgroundColor === undefined
        ? {}
        : { viewBackgroundColor: remote.settings.viewBackgroundColor }),
      ...(remote.settings.gridModeEnabled === undefined
        ? {}
        : { gridModeEnabled: remote.settings.gridModeEnabled }),
    } as unknown as SceneUpdate["appState"]
  }

  api.updateScene(update)
}

// Excalidraw loads `initialData` asynchronously. Merging before that finishes
// would let the late-arriving saved scene overwrite the merge.
async function waitUntilLoaded(api: ExcalidrawImperativeAPI): Promise<void> {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    if (!api.getAppState().isLoading) {
      return
    }

    await new Promise((resolve) => setTimeout(resolve, 50))
  }
}

interface UseWorkspaceSyncOptions {
  /** Workspace slug, or null for the default canvas (which never syncs). */
  slug: string | null
  sceneId: string
  api: ExcalidrawImperativeAPI | null
}

export function useWorkspaceSync({
  slug,
  sceneId,
  api,
}: UseWorkspaceSyncOptions) {
  const [status, setStatus] = useState<SyncStatus>({ kind: "idle" })
  const running = useRef(false)
  const alive = useRef(false)
  const backoffUntil = useRef(0)
  // Images the server permanently refused. Not retried during this session.
  const rejectedFiles = useRef(new Set<string>())
  // undefined = not loaded yet, null = this device has never synced.
  const metaRef = useRef<SyncMeta | null | undefined>(undefined)

  const sync = useCallback(
    async (force: boolean) => {
      if (!(api && slug) || running.current) {
        return
      }

      if (!navigator.onLine) {
        setStatus({ kind: "offline" })
        return
      }

      running.current = true
      setStatus({ kind: "syncing" })

      const fail = (reason: FailureReason) => {
        if (reason === "unauthorized") {
          setStatus({ kind: "signed-out" })
        } else if (reason === "not-found") {
          setStatus({ kind: "unavailable" })
        } else if (reason === "too-large") {
          setStatus({ kind: "too-large" })
        } else {
          backoffUntil.current = Date.now() + ERROR_BACKOFF_MS
          setStatus(navigator.onLine ? { kind: "error" } : { kind: "offline" })
        }
      }

      const persist = async (next: SyncMeta) => {
        metaRef.current = next
        await saveSyncMeta(sceneId, next)
      }

      try {
        await waitUntilLoaded(api)

        if (metaRef.current === undefined) {
          metaRef.current = await loadSyncMeta(sceneId)
        }

        let meta: SyncMeta | null = metaRef.current

        for (let attempt = 0; attempt <= MAX_CONFLICT_RETRIES; attempt += 1) {
          const pulled = await pullScene(slug)

          if (!alive.current) {
            return
          }

          if (pulled.status !== "ok") {
            fail(pulled.status)
            return
          }

          const remote = pulled.scene

          // 1. The server has a different version than this device last saw:
          //    merge it into the canvas.
          if (remote.version !== (meta?.serverVersion ?? 0)) {
            applyRemote(api, remote, isDirty(readLive(api), meta))

            meta = {
              serverVersion: remote.version,
              lastSyncedAt: meta?.lastSyncedAt ?? 0,
              lastPushedAt: meta?.lastPushedAt ?? null,
              syncedFingerprint: fingerprint(
                remote.elements as unknown as readonly FingerprintElement[],
                remote.settings
              ),
            }
          }

          // 2. Images. Download the ones the merged scene needs, then upload
          //    the ones only this device has. This must happen before the scene
          //    is pushed, so no other device gets an image element without its
          //    image.
          await downloadMissingFiles(api, slug, remote.fileIds)

          if (!alive.current) {
            return
          }

          const uploaded = await uploadMissingFiles(
            api,
            slug,
            remote.fileIds,
            rejectedFiles.current
          )

          if (!alive.current) {
            return
          }

          if (uploaded.status === "failed") {
            fail(uploaded.reason)
            return
          }

          // 3. Push only if there is something to push AND the hour is up
          //    (or the user asked for it).
          const live = readLive(api)
          const dirty = isDirty(live, meta)

          if (!(dirty && (force || isPushDue(meta)))) {
            const next: SyncMeta = {
              serverVersion: remote.version,
              lastSyncedAt: dirty ? (meta?.lastSyncedAt ?? 0) : Date.now(),
              lastPushedAt: meta?.lastPushedAt ?? null,
              syncedFingerprint: dirty
                ? (meta?.syncedFingerprint ?? live.fingerprint)
                : live.fingerprint,
            }

            await persist(next)
            setStatus(
              settledStatus(
                dirty,
                next.lastSyncedAt,
                rejectedFiles.current.size
              )
            )
            return
          }

          const body: PutScene = {
            baseVersion: remote.version,
            elements: live.elements as unknown as PutScene["elements"],
            settings: live.settings,
          }
          const pushed = await pushScene(slug, body)

          if (!alive.current) {
            return
          }

          if (pushed.status === "ok") {
            const now = Date.now()
            const next: SyncMeta = {
              serverVersion: pushed.version,
              lastSyncedAt: now,
              lastPushedAt: now,
              syncedFingerprint: live.fingerprint,
            }

            await persist(next)
            // The user may have kept drawing while the request was in flight.
            setStatus(
              settledStatus(
                isDirty(readLive(api), next),
                now,
                rejectedFiles.current.size
              )
            )
            return
          }

          if (pushed.status === "conflict") {
            // Another device pushed first: loop to pull, merge and retry.
            continue
          }

          fail(pushed.status)
          return
        }

        fail("error")
      } finally {
        running.current = false
      }
    },
    [api, slug, sceneId]
  )

  useEffect(() => {
    if (!(api && slug)) {
      return
    }

    alive.current = true
    void sync(false)

    const tick = () => {
      if (running.current || Date.now() < backoffUntil.current) {
        return
      }

      if (!navigator.onLine) {
        setStatus({ kind: "offline" })
        return
      }

      const meta = metaRef.current

      if (meta === undefined) {
        return
      }

      const dirty = isDirty(readLive(api), meta)
      const pullDue =
        !meta || Date.now() - meta.lastSyncedAt >= SYNC_INTERVAL_MS

      if ((dirty && isPushDue(meta)) || pullDue) {
        void sync(false)
        return
      }

      if (dirty) {
        setStatus((previous) =>
          previous.kind === "pending" ? previous : { kind: "pending" }
        )
      }
    }

    const interval = setInterval(tick, TICK_MS)
    const handleOnline = () => void sync(false)
    const handleOffline = () => setStatus({ kind: "offline" })

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      alive.current = false
      clearInterval(interval)
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [api, slug, sync])

  const syncNow = useCallback(() => sync(true), [sync])

  return { status, syncNow }
}
