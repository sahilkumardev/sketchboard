"use client"

import { Alert02Icon, RefreshIcon } from "@hugeicons/core-free-icons"
import { useStore } from "zustand"

import { Icon } from "@/components/ui/icons"
import type { BoardEditorStore } from "@/features/canvas/store/board-editor-store"
import { KEYBOARD_FOCUS_OUTLINE } from "@/features/workspace/lib/constants"
import { cn } from "@/lib/utils"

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
      className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/40 bg-primary/10 px-4 py-2 text-xs text-foreground"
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
          className={cn(
            "inline-flex items-center gap-1.5 border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-foreground",
            KEYBOARD_FOCUS_OUTLINE
          )}
        >
          <Icon icon={RefreshIcon} size={13} strokeWidth={1.75} />
          Load cloud version
        </button>
        <button
          type="button"
          onClick={onKeepLocalDraft}
          className={cn(
            "bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground transition-colors hover:bg-primary/90",
            KEYBOARD_FOCUS_OUTLINE
          )}
        >
          Keep my local changes
        </button>
      </div>
    </div>
  )
}
