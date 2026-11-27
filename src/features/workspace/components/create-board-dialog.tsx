"use client";

import { Cancel01Icon } from "@hugeicons/core-free-icons";
import {
  type PointerEvent,
  type SubmitEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { Icon } from "@/components/ui/icons";
import { BoardThumbnail } from "@/features/workspace/components/board-thumbnail";
import {
  useIsWorkspaceMutationPending,
  useWorkspaceActions,
  useWorkspaceUIStore,
} from "@/features/workspace/context/workspace-provider";
import {
  BOARD_NAME_MAX_LENGTH,
  CANVAS_THEME_OPTIONS,
  DEFAULT_BOARD_NAME,
  KEYBOARD_FOCUS_OUTLINE,
  SKETCH_PRESET_OPTIONS,
} from "@/features/workspace/lib/constants";
import type { CreateBoardDraft } from "@/features/workspace/store/workspace-ui-store";
import { cn } from "@/lib/utils";

function CreateBoardDialogForm({
  initialDraft,
}: {
  initialDraft: CreateBoardDraft;
}) {
  const { createBoard } = useWorkspaceActions();
  const isMutationPending = useIsWorkspaceMutationPending();
  const closeCreateBoardDialog = useWorkspaceUIStore(
    (state) => state.closeCreateBoardDialog,
  );

  const [boardName, setBoardName] = useState("");
  const [canvasTheme, setCanvasTheme] = useState(initialDraft.theme);
  const [sketchPreset, setSketchPreset] = useState(initialDraft.preset);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const dialogTitleId = useId();
  const nameInputId = useId();
  const presetSelectId = useId();

  useEffect(() => {
    const dialogElement = dialogRef.current;
    if (dialogElement && !dialogElement.open) {
      dialogElement.showModal();
    }
    nameInputRef.current?.focus();
  }, []);

  function handleFormSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    createBoard({
      name: boardName.trim() || DEFAULT_BOARD_NAME,
      canvasTheme,
      sketchPreset,
    });
  }

  function handleBackdropPointerDown(event: PointerEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) {
      closeCreateBoardDialog();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={dialogTitleId}
      onClose={closeCreateBoardDialog}
      onPointerDown={handleBackdropPointerDown}
      className="m-auto w-full max-w-[calc(100%-2rem)] border border-border bg-popover p-0 text-popover-foreground shadow-xl backdrop:bg-foreground/35 backdrop:backdrop-blur-[2px] sm:max-w-md"
    >
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div>
          <h2
            id={dialogTitleId}
            className="text-sm font-semibold tracking-tight"
          >
            Create new board
          </h2>
          <p className="text-xs text-muted-foreground">
            Choose a surface style and starting structure.
          </p>
        </div>
        <button
          type="button"
          onClick={closeCreateBoardDialog}
          aria-label="Close dialog"
          className={cn(
            "flex size-7 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
            KEYBOARD_FOCUS_OUTLINE,
          )}
        >
          <Icon icon={Cancel01Icon} size={16} strokeWidth={1.75} />
        </button>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-5 p-5">
        <div>
          <label
            htmlFor={nameInputId}
            className="mb-1.5 block text-xs font-medium"
          >
            Board title
          </label>
          <input
            ref={nameInputRef}
            id={nameInputId}
            type="text"
            value={boardName}
            maxLength={BOARD_NAME_MAX_LENGTH}
            onChange={(event) => setBoardName(event.target.value)}
            placeholder="e.g. API Gateway Sequence Diagram"
            className={cn(
              "w-full border border-input bg-card px-3 py-2 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus:border-ring",
              KEYBOARD_FOCUS_OUTLINE,
            )}
          />
        </div>

        <div>
          <label
            htmlFor={presetSelectId}
            className="mb-1.5 block text-xs font-medium"
          >
            Starter layout
          </label>
          <select
            id={presetSelectId}
            value={sketchPreset}
            onChange={(event) => {
              const matchedPreset = SKETCH_PRESET_OPTIONS.find(
                (option) => option.value === event.target.value,
              );
              if (matchedPreset) {
                setSketchPreset(matchedPreset.value);
              }
            }}
            className={cn(
              "w-full border border-input bg-card px-2.5 py-2 text-sm text-foreground transition-colors focus:border-ring",
              KEYBOARD_FOCUS_OUTLINE,
            )}
          >
            {SKETCH_PRESET_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="mb-2 block text-xs font-medium">
            Canvas background
          </legend>
          <div className="grid grid-cols-4 gap-2">
            {CANVAS_THEME_OPTIONS.map((option) => {
              const isSelected = canvasTheme === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setCanvasTheme(option.value)}
                  className={cn(
                    "border p-1.5 text-left transition-colors",
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-foreground",
                    KEYBOARD_FOCUS_OUTLINE,
                  )}
                >
                  <div className="mb-1.5 overflow-hidden border border-border">
                    <BoardThumbnail theme={option.value} preset="BLANK" />
                  </div>
                  <span className="block text-[11px] font-medium">
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
          <button
            type="button"
            onClick={closeCreateBoardDialog}
            className={cn(
              "border border-input bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent",
              KEYBOARD_FOCUS_OUTLINE,
            )}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isMutationPending}
            className={cn(
              "bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50",
              KEYBOARD_FOCUS_OUTLINE,
            )}
          >
            {isMutationPending ? "Creating..." : "Create board"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

export function CreateBoardDialog() {
  const createBoardDraft = useWorkspaceUIStore(
    (state) => state.createBoardDraft,
  );

  if (!createBoardDraft) {
    return null;
  }

  return <CreateBoardDialogForm initialDraft={createBoardDraft} />;
}
