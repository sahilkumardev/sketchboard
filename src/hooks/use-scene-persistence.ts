import { useCallback, useEffect, useRef, useState } from "react"

import {
  loadScene,
  type SceneAppState,
  type SceneChangeHandler,
  type SceneElements,
  type SceneFiles,
  saveScene,
} from "@/lib/scene-storage"

// At most one write per second while drawing. This is a throttle, not a
// debounce, so a long stroke can never postpone saving indefinitely.
const SAVE_INTERVAL_MS = 1000

interface Snapshot {
  elements: SceneElements
  appState: SceneAppState
  files: SceneFiles
}

type ViewState = Partial<
  Pick<
    SceneAppState,
    "scrollX" | "scrollY" | "viewBackgroundColor" | "gridModeEnabled"
  >
> & { zoom?: { value: number } }

// Every element's `version` goes up on each change (including undo and
// delete), so the sum only changes when the drawing itself changed.
function contentVersion(elements: SceneElements): number {
  let version = 0

  for (const element of elements) {
    version += element.version
  }

  return version
}

// The parts of appState we restore. A pan or zoom is saved, but it is not a
// content change (Step 5 will only mark a workspace dirty for content).
function viewSignature(appState: ViewState): string {
  return [
    appState.scrollX,
    appState.scrollY,
    appState.zoom?.value,
    appState.viewBackgroundColor,
    appState.gridModeEnabled,
  ].join("|")
}

function fileIdsOf(files: SceneFiles): string {
  return Object.keys(files).sort().join(",")
}

/**
 * Loads a scene from IndexedDB and saves changes back to it.
 *
 * The canvas must be keyed by `sceneId` (`<Canvas key={sceneId} />`) so
 * switching workspaces remounts it instead of reusing this hook's state.
 */
export function useScenePersistence(sceneId: string) {
  // False when the saved scene could not be read: saving would risk
  // overwriting data that may still be there.
  const persistenceOn = useRef(true)
  const hasRecord = useRef(false)
  const lastContent = useRef<number | null>(null)
  const lastView = useRef<string | null>(null)
  const savedFileIds = useRef("")
  const lastFileCount = useRef(0)
  const pending = useRef<Snapshot | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const persistRequested = useRef(false)

  // Created once per mount. Excalidraw accepts a promise and shows its own
  // loading state until it resolves.
  const [initialData] = useState(async () => {
    const result = await loadScene(sceneId)

    if (result.status === "error") {
      persistenceOn.current = false
      return null
    }

    if (result.status === "empty") {
      return null
    }

    const { scene } = result

    // Baseline, so the first onChange after load does not trigger a save.
    hasRecord.current = true
    lastContent.current = contentVersion(scene.elements)
    lastView.current = viewSignature(scene.appState)
    savedFileIds.current = fileIdsOf(scene.files)
    lastFileCount.current = Object.keys(scene.files).length

    return {
      elements: scene.elements,
      appState: scene.appState,
      files: scene.files,
    }
  })

  const flush = useCallback(async () => {
    if (timer.current) {
      clearTimeout(timer.current)
      timer.current = null
    }

    const snapshot = pending.current

    if (!snapshot || !persistenceOn.current) {
      return
    }

    pending.current = null

    const fileIds = fileIdsOf(snapshot.files)

    try {
      await saveScene(sceneId, snapshot, {
        writeFiles: fileIds !== savedFileIds.current,
      })
      hasRecord.current = true
      savedFileIds.current = fileIds

      // Ask the browser not to evict this data under storage pressure. Done
      // after the first real save so Firefox's prompt follows user activity.
      if (!persistRequested.current) {
        persistRequested.current = true
        void navigator.storage?.persist?.()
      }
    } catch (error) {
      console.error("[sketchspace] Could not save the scene", error)
      // Keep the snapshot so the next flush retries it, unless something
      // newer has arrived in the meantime.
      pending.current ??= snapshot
    }
  }, [sceneId])

  const onChange = useCallback<SceneChangeHandler>(
    (elements, appState, files) => {
      if (!persistenceOn.current) {
        return
      }

      // Nothing drawn yet and nothing saved yet: do not create an empty record.
      if (!hasRecord.current && elements.length === 0) {
        return
      }

      const content = contentVersion(elements)
      const view = viewSignature(appState)
      // Images downloaded by sync arrive without any drawing change.
      const fileCount = Object.keys(files).length

      if (
        content === lastContent.current &&
        view === lastView.current &&
        fileCount === lastFileCount.current
      ) {
        return
      }

      lastContent.current = content
      lastView.current = view
      lastFileCount.current = fileCount
      pending.current = { elements, appState, files }
      timer.current ??= setTimeout(() => void flush(), SAVE_INTERVAL_MS)
    },
    [flush]
  )

  // Write anything still waiting when the tab is hidden, the page is closed,
  // or the canvas unmounts.
  useEffect(() => {
    const flushNow = () => void flush()
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        flushNow()
      }
    }

    document.addEventListener("visibilitychange", onVisibilityChange)
    window.addEventListener("pagehide", flushNow)

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange)
      window.removeEventListener("pagehide", flushNow)
      flushNow()
    }
  }, [flush])

  return { initialData, onChange }
}
