"use client"

import { Alert02Icon, RefreshIcon } from "@hugeicons/core-free-icons"
import { useStore } from "zustand"

import { Icon } from "@/components/ui/icons"
import type { BoardEditorStore } from "@/features/canvas/store/board-editor-store"

interface BoardConflictBannerProps {
  editorStore: BoardEditorStore
  onKeepLocalDraft: () => void
  onLoadCloudVersion: () => void
}

export function BoardConflictBanner({
  editorStore,
  onKeepLocalDraft,
  onLoadCloudVersion,
}: BoardConflictBannerProps) {
  const conflictSnapshot = useStore(
    editorStore,
    (state) => state.conflictSnapshot
  )

  if (!conflictSnapshot) {
    return null
  }

  return (
    <div
      role="alert"
      className="absolute left-1/2 top-3 z-40 flex w-[calc(100%-6rem)] max-w-xl -translate-x-1/2 flex-wrap items-center justify-between gap-3 border border-primary/40 bg-card px-4 py-2.5 text-xs text-foreground shadow-lg"
    >
      <div className="flex items-center gap-2">
        <Icon
          icon={Alert02Icon}
          size={15}
          strokeWidth={1.75}
          className="shrink-0 text-primary"
        />
        <span>
          A newer cloud version (v{conflictSnapshot.version}) exists from
          another device. Choose which version to keep.
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onLoadCloudVersion}
          className="inline-flex items-center gap-1.5 border border-border bg-paper px-2.5 py-1 text-[11px] font-medium text-foreground outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
        >
          <Icon icon={RefreshIcon} size={13} strokeWidth={1.75} />
          Load cloud version
        </button>
        <button
          type="button"
          onClick={onKeepLocalDraft}
          className="bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90"
        >
          Keep my local changes
        </button>
      </div>
    </div>
  )
}
