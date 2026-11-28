"use client"

import { Cancel01Icon } from "@hugeicons/core-free-icons"
import {
  type PointerEvent,
  type SubmitEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"

import { Icon } from "@/components/ui/icons"
import {
  useIsWorkspaceMutationPending,
  useWorkspaceActions,
  useWorkspaceUIStore,
} from "@/features/workspace/context/workspace-provider"
import {
  BOARD_NAME_MAX_LENGTH,
  DEFAULT_BOARD_NAME,
  KEYBOARD_FOCUS_OUTLINE,
  STARTER_LAYOUT_OPTIONS,
} from "@/features/workspace/lib/constants"
import type { SketchPreset } from "@/generated/client"
import { cn } from "@/lib/utils"

function resolveStarterLayoutLabel(preset: SketchPreset): string | null {
  if (preset === "BLANK") {
    return null
  }

  return (
    STARTER_LAYOUT_OPTIONS.find((option) => option.value === preset)?.label ??
    null
  )
}

function CreateBoardPromptForm({
  starterPreset,
}: {
  starterPreset: SketchPreset
}) {
  const { createBoard } = useWorkspaceActions()
  const isMutationPending = useIsWorkspaceMutationPending()
  const closeCreateBoardPrompt = useWorkspaceUIStore(
    (state) => state.closeCreateBoardPrompt
  )

  const [boardName, setBoardName] = useState("")
  const dialogRef = useRef<HTMLDialogElement>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const dialogTitleId = useId()
  const nameInputId = useId()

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

  const starterLayoutLabel = resolveStarterLayoutLabel(starterPreset)

  function handleFormSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    createBoard({
      name: boardName.trim() || DEFAULT_BOARD_NAME,
      sketchPreset: starterPreset,
    })
  }

  function handleBackdropPointerDown(event: PointerEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) {
      closeCreateBoardPrompt()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={dialogTitleId}
      onClose={closeCreateBoardPrompt}
      onPointerDown={handleBackdropPointerDown}
      className="m-auto w-full max-w-[calc(100%-2rem)] border border-border bg-popover p-0 text-popover-foreground shadow-xl backdrop:bg-foreground/35 backdrop:backdrop-blur-[2px] sm:max-w-sm"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
        <div className="flex min-w-0 items-center gap-2">
          <h2
            id={dialogTitleId}
            className="truncate text-sm font-semibold tracking-tight"
          >
            New sketchboard
          </h2>
          {starterLayoutLabel ? (
            <span className="shrink-0 border border-border bg-paper px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              {starterLayoutLabel}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={closeCreateBoardPrompt}
          aria-label="Close dialog"
          className={cn(
            "flex size-7 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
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
            value={boardName}
            maxLength={BOARD_NAME_MAX_LENGTH}
            onChange={(event) => setBoardName(event.target.value)}
            placeholder="e.g. API Gateway Architecture"
            className={cn(
              "h-9 w-full border border-input bg-card px-3 text-xs text-foreground transition-colors placeholder:text-muted-foreground focus:border-foreground",
              KEYBOARD_FOCUS_OUTLINE
            )}
          />
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-border pt-3.5">
          <button
            type="button"
            onClick={closeCreateBoardPrompt}
            className={cn(
              "border border-input bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent",
              KEYBOARD_FOCUS_OUTLINE
            )}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isMutationPending}
            className={cn(
              "bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50",
              KEYBOARD_FOCUS_OUTLINE
            )}
          >
            {isMutationPending ? "Creating..." : "Create"}
          </button>
        </div>
      </form>
    </dialog>
  )
}

export function CreateBoardPromptDialog() {
  const pendingCreateBoardPreset = useWorkspaceUIStore(
    (state) => state.pendingCreateBoardPreset
  )

  if (pendingCreateBoardPreset === null) {
    return null
  }

  return <CreateBoardPromptForm starterPreset={pendingCreateBoardPreset} />
}
