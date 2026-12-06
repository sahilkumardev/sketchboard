"use client";

import {
  Alert02Icon,
  ArrowLeft01Icon,
  Cancel01Icon,
  CloudUploadIcon,
  Loading03Icon,
  Menu01Icon,
  Tick02Icon,
  WifiOff01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";
import Link from "next/link";
import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { useStore } from "zustand";

import {
  BOARD_MODE_OPTIONS,
  BOARD_TITLE_MAX_LENGTH,
  type BoardMode,
  CANVAS_SURFACE_OPTIONS,
  type CanvasSurface,
  WORKSPACE_ROOT_PATH,
} from "@/boards/lib/board-types";
import type { BoardSyncStatus } from "@/boards/lib/canvas-scene-types";
import type { BoardEditorStore } from "@/boards/store/board-editor-store";
import { Icon } from "@/components/ui/icon";
import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction";

interface BoardSettingsMenuProps {
  organizationName: string;
  editorStore: BoardEditorStore;
  onRenameBoard: (nextTitle: string) => void;
  onChangeCanvasTheme: (nextSurface: CanvasSurface) => void;
  onChangeBoardMode: (nextMode: BoardMode) => void;
  onTriggerManualSync: () => void;
}

function getSyncStatusPresentation(syncStatus: BoardSyncStatus) {
  switch (syncStatus) {
    case "hydrating":
      return {
        label: "Loading…",
        dotClass: "bg-muted-foreground",
        icon: Loading03Icon,
        spin: true,
      };
    case "syncing":
      return {
        label: "Syncing…",
        dotClass: "bg-amber-500",
        icon: Loading03Icon,
        spin: true,
      };
    case "saved-local":
      return {
        label: "Saved locally",
        dotClass: "bg-amber-500",
        icon: CloudUploadIcon,
        spin: false,
      };
    case "offline":
      return {
        label: "Offline",
        dotClass: "bg-muted-foreground",
        icon: WifiOff01Icon,
        spin: false,
      };
    case "conflict":
      return {
        label: "Conflict",
        dotClass: "bg-accent",
        icon: Alert02Icon,
        spin: false,
      };
    case "error":
      return {
        label: "Sync paused",
        dotClass: "bg-accent",
        icon: Alert02Icon,
        spin: false,
      };
    case "synced":
      return {
        label: "Synced",
        dotClass: "bg-emerald-500",
        icon: Tick02Icon,
        spin: false,
      };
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
  const boardTitle = useStore(editorStore, (state) => state.boardTitle);
  const canvasTheme = useStore(editorStore, (state) => state.canvasTheme);
  const boardMode = useStore(editorStore, (state) => state.boardMode);
  const syncStatus = useStore(editorStore, (state) => state.syncStatus);
  const isDirty = useStore(editorStore, (state) => state.isDirty);
  const isOnline = useStore(editorStore, (state) => state.isOnline);
  const syncErrorMessage = useStore(
    editorStore,
    (state) => state.syncErrorMessage,
  );

  const [isOpen, setIsOpen] = useState(false);
  const [titleDraft, setTitleDraft] = useState(boardTitle);
  const containerRef = useRef<HTMLDivElement>(null);
  const popoverId = useId();
  const titleInputId = useId();

  useEffect(() => {
    setTitleDraft(boardTitle);
  }, [boardTitle]);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useDismissOnOutsideInteraction(containerRef, isOpen, closeMenu);

  const statusPresentation = getSyncStatusPresentation(syncStatus);
  const canManualSync =
    isOnline && syncStatus !== "syncing" && syncStatus !== "conflict";

  function handleCommitRename() {
    onRenameBoard(titleDraft);
  }

  function handleTitleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      handleCommitRename();
      event.currentTarget.blur();
    } else if (event.key === "Escape") {
      setTitleDraft(boardTitle);
      event.currentTarget.blur();
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Board settings"
        aria-expanded={isOpen}
        aria-controls={popoverId}
        onClick={() => setIsOpen((currentlyOpen) => !currentlyOpen)}
        className="sketchboard-excalidraw-trigger"
      >
        <Icon
          icon={isOpen ? Cancel01Icon : Menu01Icon}
          size={16}
          strokeWidth={1.75}
        />
        {isDirty || syncStatus === "conflict" ? (
          <span
            aria-hidden="true"
            className={cn(
              "absolute right-1.5 top-1.5 size-1.5 rounded-full",
              statusPresentation.dotClass,
            )}
          />
        ) : null}
      </button>

      {isOpen ? (
        <div
          id={popoverId}
          role="dialog"
          aria-label="Board settings"
          className="sketchboard-excalidraw-popover"
        >
          <div className="space-y-4 p-3.5">
            <div>
              <label
                htmlFor={titleInputId}
                className="sketchboard-excalidraw-label"
              >
                Board Name
              </label>
              <input
                id={titleInputId}
                type="text"
                value={titleDraft}
                maxLength={BOARD_TITLE_MAX_LENGTH}
                onChange={(event) => setTitleDraft(event.target.value)}
                onBlur={handleCommitRename}
                onKeyDown={handleTitleKeyDown}
                aria-label="Board name"
                className="sketchboard-excalidraw-input"
              />
            </div>

            <fieldset>
              <legend className="sketchboard-excalidraw-label">
                Board Mode
              </legend>
              <div className="grid grid-cols-3 gap-1.5">
                {BOARD_MODE_OPTIONS.map((option) => {
                  const isSelected = boardMode === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isSelected}
                      data-active={isSelected ? "true" : "false"}
                      onClick={() => onChangeBoardMode(option.value)}
                      className="sketchboard-excalidraw-option"
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="sketchboard-excalidraw-label">
                Canvas Surface
              </legend>
              <div className="grid grid-cols-3 gap-1.5">
                {CANVAS_SURFACE_OPTIONS.map((option) => {
                  const isSelected = canvasTheme === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isSelected}
                      data-active={isSelected ? "true" : "false"}
                      onClick={() => onChangeCanvasTheme(option.value)}
                      className="sketchboard-excalidraw-option"
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="sketchboard-excalidraw-divider pt-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2 text-xs">
                  <span
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      statusPresentation.dotClass,
                    )}
                  />
                  <Icon
                    icon={statusPresentation.icon}
                    size={13}
                    strokeWidth={1.75}
                    className={cn(
                      "shrink-0 opacity-70",
                      statusPresentation.spin && "animate-spin",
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
                  className="sketchboard-excalidraw-sync-btn"
                >
                  {isDirty ? "Sync now" : "Synced"}
                </button>
              </div>

              {syncErrorMessage ? (
                <p className="mt-1.5 text-[11px] text-accent">
                  {syncErrorMessage}
                </p>
              ) : null}
            </div>
          </div>

          <div className="sketchboard-excalidraw-footer">
            <Link
              href={WORKSPACE_ROOT_PATH}
              className="sketchboard-excalidraw-link"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <Icon icon={ArrowLeft01Icon} size={14} strokeWidth={1.75} />
                <span className="truncate">{organizationName}</span>
              </span>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider opacity-70">
                All Boards
              </span>
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
