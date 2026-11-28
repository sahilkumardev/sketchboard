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
  BOARD_MODE_OPTIONS,
  BOARD_NAME_MAX_LENGTH,
  CANVAS_SURFACE_OPTIONS,
  WORKSPACE_ROOT_PATH,
} from "@/features/workspace/lib/constants"
import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"
import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction"
import { cn } from "@/lib/utils"

interface BoardSettingsMenuProps {
  organizationName: string
  editorStore: BoardEditorStore
  onRenameBoard: (nextName: string) => void
  onChangeCanvasTheme: (nextSurface: CanvasSurface) => void
  onChangeBoardMode: (nextMode: BoardMode) => void
  onTriggerManualSync: () => void
}

function getSyncStatusPresentation(syncStatus: BoardSyncStatus) {
  switch (syncStatus) {
    case "hydrating":
      return {
        label: "Loading board...",
        dotClass: "bg-neutral-400",
        icon: Loading03Icon,
        spin: true,
      }
    case "synced":
      return {
        label: "Synced to cloud",
        dotClass: "bg-emerald-500",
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
        dotClass: "bg-indigo-500",
        icon: Loading03Icon,
        spin: true,
      }
    case "offline":
      return {
        label: "Offline (local cache)",
        dotClass: "bg-neutral-400",
        icon: WifiOff01Icon,
        spin: false,
      }
    case "conflict":
      return {
        label: "Sync conflict",
        dotClass: "bg-rose-500",
        icon: Alert02Icon,
        spin: false,
      }
    case "error":
      return {
        label: "Sync failed",
        dotClass: "bg-rose-500",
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
  onChangeBoardMode,
  onTriggerManualSync,
}: BoardSettingsMenuProps) {
  const boardName = useStore(editorStore, (state) => state.boardName)
  const canvasTheme = useStore(editorStore, (state) => state.canvasTheme)
  const boardMode = useStore(editorStore, (state) => state.boardMode)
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
    event.stopPropagation()
    if (event.key === "Enter") {
      event.currentTarget.blur()
    } else if (event.key === "Escape") {
      setDraftTitle(boardName)
      event.currentTarget.blur()
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Board settings"
        aria-expanded={isMenuOpen}
        aria-controls={menuPanelId}
        onClick={() => setIsMenuOpen((currentlyOpen) => !currentlyOpen)}
        className="sketchspace-excalidraw-trigger"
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
          className="sketchspace-excalidraw-popover"
        >
          <div className="space-y-3.5 p-3">
            <div>
              <label
                htmlFor={boardTitleInputId}
                className="sketchspace-excalidraw-label"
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
                className="sketchspace-excalidraw-input"
              />
            </div>

            <fieldset>
              <legend className="sketchspace-excalidraw-label">Theme</legend>
              <div className="grid grid-cols-3 gap-1.5">
                {BOARD_MODE_OPTIONS.map((option) => {
                  const isSelected = boardMode === option.value
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isSelected}
                      data-active={isSelected ? "true" : "false"}
                      onClick={() => onChangeBoardMode(option.value)}
                      className="sketchspace-excalidraw-option"
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="sketchspace-excalidraw-label">
                Canvas Surface
              </legend>
              <div className="grid grid-cols-3 gap-1.5">
                {CANVAS_SURFACE_OPTIONS.map((option) => {
                  const isSelected = canvasTheme === option.value
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isSelected}
                      data-active={isSelected ? "true" : "false"}
                      onClick={() => onChangeCanvasTheme(option.value)}
                      className="sketchspace-excalidraw-option"
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="sketchspace-excalidraw-divider pt-3">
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
                      "shrink-0 opacity-70",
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
                  className="sketchspace-excalidraw-sync-btn"
                >
                  {isDirty ? "Sync now" : "Synced"}
                </button>
              </div>

              {syncErrorMessage ? (
                <p className="mt-1.5 text-[11px] text-rose-500">
                  {syncErrorMessage}
                </p>
              ) : null}
            </div>
          </div>

          <div className="sketchspace-excalidraw-footer">
            <Link
              href={WORKSPACE_ROOT_PATH}
              className="sketchspace-excalidraw-link"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <Icon icon={ArrowLeft01Icon} size={14} strokeWidth={1.75} />
                <span className="truncate">{organizationName}</span>
              </span>
              <span className="shrink-0 text-[10px] uppercase tracking-wider opacity-70">
                All Boards
              </span>
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  )
}
