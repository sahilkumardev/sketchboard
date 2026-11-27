"use client"

import {
  Alert02Icon,
  ArrowLeft01Icon,
  CloudUploadIcon,
  Loading03Icon,
  Tick02Icon,
  WifiOff01Icon,
} from "@hugeicons/core-free-icons"
import Link from "next/link"
import { type KeyboardEvent, useEffect, useState } from "react"
import { useStore } from "zustand"

import { Icon } from "@/components/ui/icons"
import type { BoardSyncStatus } from "@/features/canvas/lib/canvas-scene-types"
import type { BoardEditorStore } from "@/features/canvas/store/board-editor-store"
import {
  BOARD_NAME_MAX_LENGTH,
  CANVAS_THEME_OPTIONS,
  KEYBOARD_FOCUS_OUTLINE,
  WORKSPACE_ROOT_PATH,
} from "@/features/workspace/lib/constants"
import type { CanvasTheme } from "@/generated/client"
import { cn } from "@/lib/utils"

interface BoardTopBarProps {
  organizationName: string
  editorStore: BoardEditorStore
  onRenameBoard: (nextName: string) => void
  onChangeCanvasTheme: (nextTheme: CanvasTheme) => void
  onTriggerManualSync: () => void
}

function getSyncStatusPresentation(syncStatus: BoardSyncStatus) {
  switch (syncStatus) {
    case "hydrating":
      return {
        label: "Loading...",
        dotClass: "bg-muted-foreground",
        icon: Loading03Icon,
        spin: true,
      }
    case "synced":
      return {
        label: "Synced",
        dotClass: "bg-emerald-600",
        icon: Tick02Icon,
        spin: false,
      }
    case "saved-local":
      return {
        label: "Saved locally",
        dotClass: "bg-amber-500",
        icon: CloudUploadIcon,
        spin: false,
      }
    case "syncing":
      return {
        label: "Syncing...",
        dotClass: "bg-primary",
        icon: Loading03Icon,
        spin: true,
      }
    case "offline":
      return {
        label: "Offline",
        dotClass: "bg-muted-foreground",
        icon: WifiOff01Icon,
        spin: false,
      }
    case "conflict":
      return {
        label: "Sync conflict",
        dotClass: "bg-primary",
        icon: Alert02Icon,
        spin: false,
      }
    case "error":
      return {
        label: "Retry sync",
        dotClass: "bg-destructive",
        icon: Alert02Icon,
        spin: false,
      }
  }
}

export function BoardTopBar({
  organizationName,
  editorStore,
  onRenameBoard,
  onChangeCanvasTheme,
  onTriggerManualSync,
}: BoardTopBarProps) {
  const boardName = useStore(editorStore, (state) => state.boardName)
  const canvasTheme = useStore(editorStore, (state) => state.canvasTheme)
  const syncStatus = useStore(editorStore, (state) => state.syncStatus)
  const isDirty = useStore(editorStore, (state) => state.isDirty)
  const syncErrorMessage = useStore(
    editorStore,
    (state) => state.syncErrorMessage
  )

  const [draftTitle, setDraftTitle] = useState(boardName)

  useEffect(() => {
    setDraftTitle(boardName)
  }, [boardName])

  const statusPresentation = getSyncStatusPresentation(syncStatus)
  const canManualSync =
    syncStatus !== "syncing" &&
    syncStatus !== "hydrating" &&
    syncStatus !== "conflict"

  function handleTitleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.currentTarget.blur()
    } else if (event.key === "Escape") {
      setDraftTitle(boardName)
      event.currentTarget.blur()
    }
  }

  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-3 lg:px-4">
      <div className="flex min-w-0 items-center gap-2 text-xs">
        <Link
          href={WORKSPACE_ROOT_PATH}
          aria-label="Back to workspace boards"
          className={cn(
            "inline-flex h-7 items-center gap-1.5 border border-border bg-paper px-2 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground",
            KEYBOARD_FOCUS_OUTLINE
          )}
        >
          <Icon icon={ArrowLeft01Icon} size={14} strokeWidth={1.75} />
          <span className="hidden sm:inline">{organizationName}</span>
        </Link>

        <span className="text-muted-foreground opacity-40">/</span>

        <input
          type="text"
          aria-label="Board title"
          value={draftTitle}
          maxLength={BOARD_NAME_MAX_LENGTH}
          onChange={(event) => setDraftTitle(event.target.value)}
          onBlur={() => onRenameBoard(draftTitle)}
          onKeyDown={handleTitleKeyDown}
          className={cn(
            "h-7 min-w-0 max-w-44 truncate border border-transparent bg-transparent px-1.5 text-xs font-semibold text-foreground transition-colors hover:border-border focus:border-ring focus:bg-paper sm:max-w-72",
            KEYBOARD_FOCUS_OUTLINE
          )}
        />
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <fieldset className="hidden h-7 border border-border bg-paper md:flex">
          <legend className="sr-only">Canvas surface</legend>
          {CANVAS_THEME_OPTIONS.map((option, index) => {
            const isActive = canvasTheme === option.value
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChangeCanvasTheme(option.value)}
                className={cn(
                  "px-2 text-[11px] font-medium transition-colors",
                  index > 0 && "border-l border-border",
                  isActive
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground",
                  KEYBOARD_FOCUS_OUTLINE
                )}
              >
                {option.label}
              </button>
            )
          })}
        </fieldset>

        <button
          type="button"
          disabled={!canManualSync}
          onClick={onTriggerManualSync}
          title={
            syncErrorMessage ??
            (isDirty
              ? "Click or press Ctrl+S to sync to cloud now"
              : "All changes synced to cloud")
          }
          className={cn(
            "inline-flex h-7 items-center gap-1.5 border border-border bg-paper px-2.5 text-[11px] font-medium text-foreground transition-colors hover:border-foreground disabled:opacity-60",
            KEYBOARD_FOCUS_OUTLINE
          )}
        >
          <span
            className={cn("size-1.5 rounded-full", statusPresentation.dotClass)}
          />
          <Icon
            icon={statusPresentation.icon}
            size={13}
            strokeWidth={1.75}
            className={cn(statusPresentation.spin && "animate-spin")}
          />
          <span>{statusPresentation.label}</span>
        </button>
      </div>
    </header>
  )
}
