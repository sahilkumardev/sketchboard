"use client"

import {
  Alert02Icon,
  ArrowLeft01Icon,
  Cancel01Icon,
  CloudUploadIcon,
  Loading03Icon,
  Menu01Icon,
  Tick02Icon,
  WifiOff01Icon,
} from "@hugeicons/core-free-icons"
import Link from "next/link"
import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"
import { useStore } from "zustand"

import { Icon } from "@/components/ui/icons"
import type { BoardSyncStatus } from "@/features/canvas/lib/canvas-scene-types"
import type { BoardEditorStore } from "@/features/canvas/store/board-editor-store"
import {
  BOARD_NAME_MAX_LENGTH,
  CANVAS_THEME_OPTIONS,
  WORKSPACE_ROOT_PATH,
} from "@/features/workspace/lib/constants"
import type { CanvasTheme } from "@/generated/client"
import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction"
import { cn } from "@/lib/utils"

interface BoardSettingsMenuProps {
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
        label: "Loading board...",
        dotClass: "bg-muted-foreground",
        icon: Loading03Icon,
        spin: true,
      }
    case "synced":
      return {
        label: "Synced to cloud",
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
        label: "Offline (local cache)",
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
        label: "Sync failed",
        dotClass: "bg-destructive",
        icon: Alert02Icon,
        spin: false,
      }
  }
}

export function BoardSettingsMenu({
  organizationName,
  editorStore,
  onRenameBoard,
  onChangeCanvasTheme,
  onTriggerManualSync,
}: BoardSettingsMenuProps) {
  const boardName = useStore(editorStore, (state) => state.boardName)
  const canvasTheme = useStore(editorStore, (state) => state.canvasTheme)
  const syncStatus = useStore(editorStore, (state) => state.syncStatus)
  const isDirty = useStore(editorStore, (state) => state.isDirty)
  const syncErrorMessage = useStore(
    editorStore,
    (state) => state.syncErrorMessage
  )

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [draftTitle, setDraftTitle] = useState(boardName)

  const containerRef = useRef<HTMLDivElement>(null)
  const menuPanelId = useId()
  const boardTitleInputId = useId()

  const closeMenu = useCallback(() => setIsMenuOpen(false), [])
  useDismissOnOutsideInteraction(containerRef, isMenuOpen, closeMenu)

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
      event.stopPropagation()
      setDraftTitle(boardName)
      event.currentTarget.blur()
    }
  }

  return (
    <div ref={containerRef} className="absolute right-3 top-3 z-30">
      <button
        type="button"
        aria-label="Board settings"
        aria-expanded={isMenuOpen}
        aria-controls={menuPanelId}
        onClick={() => setIsMenuOpen((currentlyOpen) => !currentlyOpen)}
        className="relative flex size-9 items-center justify-center border border-border bg-card text-foreground shadow-sm outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
      >
        <Icon
          icon={isMenuOpen ? Cancel01Icon : Menu01Icon}
          size={16}
          strokeWidth={1.75}
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute right-1.5 top-1.5 size-1.5 rounded-full",
            statusPresentation.dotClass
          )}
        />
      </button>

      {isMenuOpen ? (
        <div
          id={menuPanelId}
          role="dialog"
          aria-label="Board settings"
          className="absolute right-0 top-11 w-72 border border-border bg-popover text-popover-foreground shadow-lg"
        >
          <div className="space-y-4 p-3.5">
            <div>
              <label
                htmlFor={boardTitleInputId}
                className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Board Name
              </label>
              <input
                id={boardTitleInputId}
                type="text"
                value={draftTitle}
                maxLength={BOARD_NAME_MAX_LENGTH}
                onChange={(event) => setDraftTitle(event.target.value)}
                onBlur={() => onRenameBoard(draftTitle)}
                onKeyDown={handleTitleKeyDown}
                className="h-8 w-full border border-input bg-paper px-2.5 text-xs font-medium text-foreground outline-none transition-colors focus:border-foreground focus:bg-card"
              />
            </div>

            <fieldset>
              <legend className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Canvas Surface
              </legend>
              <div className="grid grid-cols-2 gap-1.5">
                {CANVAS_THEME_OPTIONS.map((option) => {
                  const isSelected = canvasTheme === option.value
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onChangeCanvasTheme(option.value)}
                      className={cn(
                        "h-8 border px-2.5 text-left text-xs font-medium outline-none transition-colors focus-visible:border-foreground",
                        isSelected
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-paper text-foreground hover:border-foreground"
                      )}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="border-t border-border pt-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2 text-xs">
                  <span
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      statusPresentation.dotClass
                    )}
                  />
                  <Icon
                    icon={statusPresentation.icon}
                    size={13}
                    strokeWidth={1.75}
                    className={cn(
                      "shrink-0 text-muted-foreground",
                      statusPresentation.spin && "animate-spin"
                    )}
                  />
                  <span className="truncate font-medium">
                    {statusPresentation.label}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={!canManualSync}
                  onClick={onTriggerManualSync}
                  className="shrink-0 border border-border bg-paper px-2 py-1 text-[11px] font-medium text-foreground outline-none transition-colors hover:border-foreground focus-visible:border-foreground disabled:opacity-50"
                >
                  {isDirty ? "Sync now" : "Synced"}
                </button>
              </div>

              {syncErrorMessage ? (
                <p className="mt-1.5 text-[11px] text-destructive">
                  {syncErrorMessage}
                </p>
              ) : null}
            </div>
          </div>

          <div className="border-t border-border bg-paper px-3.5 py-2.5">
            <Link
              href={WORKSPACE_ROOT_PATH}
              className="flex items-center justify-between text-xs font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <Icon icon={ArrowLeft01Icon} size={14} strokeWidth={1.75} />
                <span className="truncate">{organizationName}</span>
              </span>
              <span className="shrink-0 text-[10px] uppercase tracking-wider">
                All Boards
              </span>
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  )
}
