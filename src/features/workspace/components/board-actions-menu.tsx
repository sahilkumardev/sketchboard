"use client";

import {
  Delete02Icon,
  MoreHorizontalIcon,
  RefreshIcon,
} from "@hugeicons/core-free-icons";
import { type ReactNode, useCallback, useRef, useState } from "react";

import { Icon, type IconType } from "@/components/ui/icons";
import { KEYBOARD_FOCUS_OUTLINE } from "@/features/workspace/lib/constants";
import type { WorkspaceBoardSummary } from "@/features/workspace/lib/types";
import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction";
import { cn } from "@/lib/utils";

export interface BoardMutationHandlers {
  onToggleTrash: (board: WorkspaceBoardSummary) => void;
  onDeleteForever: (board: WorkspaceBoardSummary) => void;
}

interface BoardActionsMenuProps extends BoardMutationHandlers {
  board: WorkspaceBoardSummary;
  disabled: boolean;
}

const MENU_ITEM_TONE_CLASSES = {
  default: "",
  success: "text-emerald-700",
  danger: "text-destructive",
} as const;

function ActionMenuItem({
  icon,
  tone = "default",
  onClick,
  children,
}: {
  icon: IconType;
  tone?: keyof typeof MENU_ITEM_TONE_CLASSES;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs hover:bg-accent",
        MENU_ITEM_TONE_CLASSES[tone],
        KEYBOARD_FOCUS_OUTLINE,
      )}
    >
      <Icon icon={icon} size={14} strokeWidth={1.75} />
      {children}
    </button>
  );
}

export function BoardActionsMenu({
  board,
  disabled,
  onToggleTrash,
  onDeleteForever,
}: BoardActionsMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useDismissOnOutsideInteraction(containerRef, isMenuOpen, closeMenu);

  const isTrashed = board.deletedAt !== null;

  return (
    <div ref={containerRef} className="relative z-10">
      <button
        type="button"
        aria-label={`Actions for ${board.name}`}
        aria-expanded={isMenuOpen}
        aria-haspopup="menu"
        disabled={disabled}
        onClick={() => setIsMenuOpen((currentlyOpen) => !currentlyOpen)}
        className={cn(
          "flex size-7 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-50",
          KEYBOARD_FOCUS_OUTLINE,
        )}
      >
        <Icon icon={MoreHorizontalIcon} size={16} strokeWidth={1.75} />
      </button>

      {isMenuOpen ? (
        <div
          role="menu"
          className="absolute right-0 top-8 z-30 w-44 border border-border bg-popover py-1 shadow-lg"
        >
          <ActionMenuItem
            icon={isTrashed ? RefreshIcon : Delete02Icon}
            tone={isTrashed ? "success" : "danger"}
            onClick={() => {
              closeMenu();
              onToggleTrash(board);
            }}
          >
            {isTrashed ? "Restore board" : "Move to trash"}
          </ActionMenuItem>
          {isTrashed ? (
            <ActionMenuItem
              icon={Delete02Icon}
              tone="danger"
              onClick={() => {
                closeMenu();
                onDeleteForever(board);
              }}
            >
              Delete permanently
            </ActionMenuItem>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
