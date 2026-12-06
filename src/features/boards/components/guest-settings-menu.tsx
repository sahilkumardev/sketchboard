"use client";

import {
  ArrowUpRight01Icon,
  Cancel01Icon,
  CloudUploadIcon,
  Delete02Icon,
  Layers01Icon,
  Loading03Icon,
  Menu01Icon,
  Tick02Icon,
  WifiOff01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";
import Link from "next/link";
import { useOffline } from "next/offline";
import { useCallback, useId, useRef, useState } from "react";
import { useStore } from "zustand";

import {
  BOARD_MODE_OPTIONS,
  type BoardMode,
  CANVAS_SURFACE_OPTIONS,
  type CanvasSurface,
  WORKSPACE_ROOT_PATH,
} from "@/boards/lib/board-types";
import type {
  GuestEditorStore,
  GuestSaveStatus,
} from "@/boards/store/guest-editor-store";
import { Icon } from "@/components/ui/icon";
import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction";

interface GuestSettingsMenuProps {
  isAuthenticated: boolean;
  editorStore: GuestEditorStore;
  onChangeCanvasTheme: (nextSurface: CanvasSurface) => void;
  onChangeBoardMode: (nextMode: BoardMode) => void;
  onClearCanvas: () => void;
  onStartSignInFlow: () => void;
  onOpenSaveDialog: () => void;
}

function getGuestStatusPresentation(
  saveStatus: GuestSaveStatus,
  isOffline: boolean,
) {
  switch (saveStatus) {
    case "hydrating":
      return {
        label: "Loading…",
        dotClass: "bg-muted-foreground",
        icon: Loading03Icon,
        spin: true,
      };
    case "saving":
      return {
        label: "Saving locally…",
        dotClass: "bg-amber-500",
        icon: Loading03Icon,
        spin: true,
      };
    case "saved-local":
      return {
        label: isOffline ? "Saved offline" : "Saved locally",
        dotClass: "bg-emerald-500",
        icon: Tick02Icon,
        spin: false,
      };
    case "empty":
      return {
        label: isOffline ? "Offline canvas" : "Guest canvas",
        dotClass: "bg-muted-foreground",
        icon: isOffline ? WifiOff01Icon : CloudUploadIcon,
        spin: false,
      };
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
  const canvasTheme = useStore(editorStore, (state) => state.canvasTheme);
  const boardMode = useStore(editorStore, (state) => state.boardMode);
  const hasElements = useStore(editorStore, (state) => state.hasElements);
  const saveStatus = useStore(editorStore, (state) => state.saveStatus);

  const isOffline = useOffline();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const popoverId = useId();

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useDismissOnOutsideInteraction(containerRef, isOpen, closeMenu);

  const statusPresentation = getGuestStatusPresentation(saveStatus, isOffline);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Canvas settings"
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
        {hasElements ? (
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
          aria-label="Canvas settings"
          className="sketchboard-excalidraw-popover"
        >
          <div className="space-y-4 p-3.5">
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

                {hasElements ? (
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      onClearCanvas();
                    }}
                    className="sketchboard-excalidraw-sync-btn inline-flex items-center gap-1"
                  >
                    <Icon icon={Delete02Icon} size={12} strokeWidth={1.75} />
                    <span>Clear</span>
                  </button>
                ) : null}
              </div>

              <div className="mt-3">
                {isOffline ? (
                  <p className="text-[11px] leading-relaxed text-muted-foreground">
                    You are offline. Draw and create wireframes freely — your
                    work is saved on this device until you reconnect.
                  </p>
                ) : isAuthenticated ? (
                  hasElements ? (
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu();
                        onOpenSaveDialog();
                      }}
                      className="sketchboard-excalidraw-primary-btn"
                    >
                      <Icon
                        icon={CloudUploadIcon}
                        size={14}
                        strokeWidth={1.75}
                      />
                      <span>Save to Workspace</span>
                    </button>
                  ) : null
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      onStartSignInFlow();
                    }}
                    className="sketchboard-excalidraw-primary-btn"
                  >
                    <Icon icon={CloudUploadIcon} size={14} strokeWidth={1.75} />
                    <span>
                      {hasElements
                        ? "Sign in & Save to Workspace"
                        : "Sign in to Sync"}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {isAuthenticated ? (
            <div className="sketchboard-excalidraw-footer">
              <Link
                href={WORKSPACE_ROOT_PATH}
                className="sketchboard-excalidraw-link"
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
  );
}
