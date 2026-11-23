"use client"

import dynamic from "next/dynamic"

import { DEFAULT_SCENE_ID } from "@/lib/scene-storage"

// Excalidraw touches window/document when imported, so it must never run on
// the server. `ssr: false` is only allowed inside a Client Component, which is
// why this loader is its own small file.
const WhiteboardCanvas = dynamic(() => import("./canvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
      Loading canvas...
    </div>
  ),
})

interface WhiteboardProps {
  /** Storage id of the scene to open. Defaults to the canvas at "/". */
  sceneId?: string
  /** Slug of the workspace being edited. Omit for the default canvas, which
   * is never synced. */
  workspaceSlug?: string
}

export function Whiteboard({
  sceneId = DEFAULT_SCENE_ID,
  workspaceSlug,
}: WhiteboardProps) {
  // The key remounts the canvas when the scene changes, so it loads the new
  // scene instead of reusing the previous one's state.
  return (
    <WhiteboardCanvas
      key={sceneId}
      sceneId={sceneId}
      workspaceSlug={workspaceSlug ?? null}
    />
  )
}
