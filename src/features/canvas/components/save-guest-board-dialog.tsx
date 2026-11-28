"use client"

import { Alert02Icon, Cancel01Icon } from "@hugeicons/core-free-icons"
import Link from "next/link"
import {
  type PointerEvent,
  type SubmitEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"
import { useStore } from "zustand"

import { Icon } from "@/components/ui/icons"
import type { GuestEditorStore } from "@/features/canvas/store/guest-editor-store"
import {
  BOARD_NAME_MAX_LENGTH,
  DEFAULT_BOARD_NAME,
  KEYBOARD_FOCUS_OUTLINE,
  WORKSPACE_ROOT_PATH,
} from "@/features/workspace/lib/constants"
import { cn } from "@/lib/utils"

interface SaveGuestBoardDialogProps {
  editorStore: GuestEditorStore
  onConfirmSave: (boardName: string) => void
}

function SaveGuestBoardForm({
  editorStore,
  onConfirmSave,
}: SaveGuestBoardDialogProps) {
  const handoffStatus = useStore(editorStore, (state) => state.handoffStatus)
  const handoffError = useStore(editorStore, (state) => state.handoffError)
  const closeSaveDialog = useStore(
    editorStore,
    (state) => state.closeSaveDialog
  )

  const [boardName, setBoardName] = useState("")
  const dialogRef = useRef<HTMLDialogElement>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const dialogTitleId = useId()
  const nameInputId = useId()

  const isSaving = handoffStatus === "saving"

  useEffect(() => {
    const dialogElement = dialogRef.current
    if (dialogElement && !dialogElement.open) {
      dialogElement.showModal()
    }
    const frameId = requestAnimationFrame(() => {
      nameInputRef.current?.focus()
    })
    return () => cancelAnimationFrame(frameId)
  }, [])

  function handleFormSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSaving) {
      return
    }
    onConfirmSave(boardName.trim() || DEFAULT_BOARD_NAME)
  }

  function handleBackdropPointerDown(event: PointerEvent<HTMLDialogElement>) {
    if (!isSaving && event.target === dialogRef.current) {
      closeSaveDialog()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={dialogTitleId}
      onClose={closeSaveDialog}
      onPointerDown={handleBackdropPointerDown}
      className="m-auto w-full max-w-[calc(100%-2rem)] border border-border bg-popover p-0 text-popover-foreground shadow-xl backdrop:bg-foreground/35 backdrop:backdrop-blur-[2px] sm:max-w-sm"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
        <h2
          id={dialogTitleId}
          className="truncate text-sm font-semibold tracking-tight"
        >
          Save to workspace
        </h2>
        <button
          type="button"
          disabled={isSaving}
          onClick={closeSaveDialog}
          aria-label="Close dialog"
          className={cn(
            "flex size-7 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-50",
            KEYBOARD_FOCUS_OUTLINE
          )}
        >
          <Icon icon={Cancel01Icon} size={16} strokeWidth={1.75} />
        </button>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-4 p-4">
        <div>
          <label
            htmlFor={nameInputId}
            className="mb-1.5 block text-xs font-medium text-foreground"
          >
            Board name
          </label>
          <input
            ref={nameInputRef}
            id={nameInputId}
            type="text"
            disabled={isSaving}
            value={boardName}
            maxLength={BOARD_NAME_MAX_LENGTH}
            onChange={(event) => setBoardName(event.target.value)}
            placeholder="e.g. Product Architecture"
            className={cn(
              "h-9 w-full border border-input bg-card px-3 text-xs text-foreground transition-colors placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60",
              KEYBOARD_FOCUS_OUTLINE
            )}
          />
          <p className="mt-1.5 text-[11px] text-muted-foreground">
            Your drawing and pasted images will be synced to your cloud
            workspace.
          </p>
        </div>

        {handoffError ? (
          <div
            role="alert"
            className="flex items-start gap-2 border border-destructive/40 bg-destructive/5 p-2.5 text-[11px] text-destructive"
          >
            <Icon
              icon={Alert02Icon}
              size={14}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0"
            />
            <div className="space-y-1">
              <p>{handoffError}</p>
              <Link
                href={WORKSPACE_ROOT_PATH}
                className="inline-block font-medium underline underline-offset-2"
              >
                Open Workspace to manage boards
              </Link>
            </div>
          </div>
        ) : null}

        <div className="flex items-center justify-end gap-2 border-t border-border pt-3.5">
          <button
            type="button"
            disabled={isSaving}
            onClick={closeSaveDialog}
            className={cn(
              "border border-input bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent disabled:opacity-50",
              KEYBOARD_FOCUS_OUTLINE
            )}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className={cn(
              "bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50",
              KEYBOARD_FOCUS_OUTLINE
            )}
          >
            {isSaving ? "Saving..." : "Save & Open"}
          </button>
        </div>
      </form>
    </dialog>
  )
}

export function SaveGuestBoardDialog({
  editorStore,
  onConfirmSave,
}: SaveGuestBoardDialogProps) {
  const isSaveDialogOpen = useStore(
    editorStore,
    (state) => state.isSaveDialogOpen
  )

  if (!isSaveDialogOpen) {
    return null
  }

  return (
    <SaveGuestBoardForm
      editorStore={editorStore}
      onConfirmSave={onConfirmSave}
    />
  )
}
