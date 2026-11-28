"use client"

import {
  ArrowUpRight01Icon,
  Cancel01Icon,
  CloudUploadIcon,
  Delete02Icon,
  Layers01Icon,
  Loading03Icon,
  Menu01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"
import Link from "next/link"
import { useCallback, useId, useRef, useState } from "react"
import { useStore } from "zustand"

import { Icon } from "@/components/ui/icons"
import type {
  GuestEditorStore,
  GuestSaveStatus,
} from "@/features/canvas/store/guest-editor-store"
import {
  BOARD_MODE_OPTIONS,
  CANVAS_SURFACE_OPTIONS,
  WORKSPACE_ROOT_PATH,
} from "@/features/workspace/lib/constants"
import type { BoardMode, CanvasSurface } from "@/features/workspace/lib/types"
import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction"
import { cn } from "@/lib/utils"

interface GuestSettingsMenuProps {
  isAuthenticated: boolean
  editorStore: GuestEditorStore
  onChangeCanvasTheme: (nextSurface: CanvasSurface) => void
  onChangeBoardMode: (nextMode: BoardMode) => void
  onClearCanvas: () => void
  onStartSignInFlow: () => void
  onOpenSaveDialog: () => void
}

function getGuestStatusPresentation(saveStatus: GuestSaveStatus) {
  switch (saveStatus) {
    case "hydrating":
      return {
        label: "Loading scratchpad...",
        dotClass: "bg-neutral-400",
        icon: Loading03Icon,
        spin: true,
      }
    case "saving":
      return {
        label: "Saving locally...",
        dotClass: "bg-amber-500",
        icon: Loading03Icon,
        spin: true,
      }
    case "saved-local":
      return {
        label: "Saved in browser",
        dotClass: "bg-amber-500",
        icon: Tick02Icon,
        spin: false,
      }
    case "empty":
      return {
        label: "Local scratchpad",
        dotClass: "bg-emerald-500",
        icon: Tick02Icon,
        spin: false,
      }
  }
}

export function GuestSettingsMenu({
  isAuthenticated,
  editorStore,
  onChangeCanvasTheme,
  onChangeBoardMode,
  onClearCanvas,
  onStartSignInFlow,
  onOpenSaveDialog,
}: GuestSettingsMenuProps) {
  const canvasTheme = useStore(editorStore, (state) => state.canvasTheme)
  const boardMode = useStore(editorStore, (state) => state.boardMode)
  const hasElements = useStore(editorStore, (state) => state.hasElements)
  const saveStatus = useStore(editorStore, (state) => state.saveStatus)

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const menuPanelId = useId()

  const closeMenu = useCallback(() => setIsMenuOpen(false), [])
  useDismissOnOutsideInteraction(containerRef, isMenuOpen, closeMenu)

  const statusPresentation = getGuestStatusPresentation(saveStatus)

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Canvas menu"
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
          aria-label="Canvas menu"
          className="sketchspace-excalidraw-popover"
        >
          <div className="space-y-3.5 p-3">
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

                {hasElements ? (
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu()
                      onClearCanvas()
                    }}
                    className="sketchspace-excalidraw-sync-btn inline-flex items-center gap-1"
                  >
                    <Icon icon={Delete02Icon} size={12} strokeWidth={1.75} />
                    Clear
                  </button>
                ) : null}
              </div>

              <div className="mt-3">
                {isAuthenticated ? (
                  hasElements ? (
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu()
                        onOpenSaveDialog()
                      }}
                      className="sketchspace-excalidraw-primary-btn"
                    >
                      <Icon
                        icon={CloudUploadIcon}
                        size={14}
                        strokeWidth={1.75}
                      />
                      Save to Workspace
                    </button>
                  ) : null
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu()
                      onStartSignInFlow()
                    }}
                    className="sketchspace-excalidraw-primary-btn"
                  >
                    <Icon icon={CloudUploadIcon} size={14} strokeWidth={1.75} />
                    {hasElements
                      ? "Sign in & Save to Workspace"
                      : "Sign in to Sync"}
                  </button>
                )}
              </div>
            </div>
          </div>

          {isAuthenticated ? (
            <div className="sketchspace-excalidraw-footer">
              <Link
                href={WORKSPACE_ROOT_PATH}
                className="sketchspace-excalidraw-link"
              >
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Icon icon={Layers01Icon} size={14} strokeWidth={1.75} />
                  <span className="truncate">Open Workspace</span>
                </span>
                <Icon icon={ArrowUpRight01Icon} size={13} strokeWidth={1.75} />
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
