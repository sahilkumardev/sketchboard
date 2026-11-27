"use client";

import {
  Delete02Icon,
  MoreHorizontalIcon,
  RefreshIcon,
} from "@hugeicons/core-free-icons";
import { type ReactNode, useRef, useState } from "react";

import { Icon, type IconType } from "@/components/ui/icons";
import { FOCUS_RING } from "@/features/workspace/lib/constants";
import type { WorkspaceBoardItem } from "@/features/workspace/lib/types";
import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction";
import { cn } from "@/lib/utils";

export interface BoardActionHandlers {
  onToggleTrash: (board: WorkspaceBoardItem) => void;
  onDeleteForever: (board: WorkspaceBoardItem) => void;
}

interface BoardActionsMenuProps extends BoardActionHandlers {
  board: WorkspaceBoardItem;
  disabled: boolean;
}

const MENU_ITEM_TONES = {
  default: "",
  success: "text-emerald-700",
  danger: "text-destructive",
} as const;

function MenuItem({
  icon,
  tone = "default",
  onClick,
  children,
}: {
  icon: IconType;
  tone?: keyof typeof MENU_ITEM_TONES;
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
        MENU_ITEM_TONES[tone],
        FOCUS_RING,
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
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  useDismissOnOutsideInteraction(containerRef, isOpen, () => setIsOpen(false));

  const isTrashed = board.deletedAt !== null;

  const run = (handler: (board: WorkspaceBoardItem) => void) => () => {
    setIsOpen(false);
    handler(board);
  };

  return (
    <div ref={containerRef} className="relative z-10">
      <button
        type="button"
        aria-label="Board actions"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        disabled={disabled}
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          "flex size-7 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-50",
          FOCUS_RING,
        )}
      >
        <Icon icon={MoreHorizontalIcon} size={16} strokeWidth={1.75} />
      </button>

      {isOpen ? (
        <div
          role="menu"
          className="absolute right-0 top-8 z-30 w-44 border border-border bg-popover py-1 shadow-lg"
        >
          <MenuItem
            icon={isTrashed ? RefreshIcon : Delete02Icon}
            tone={isTrashed ? "success" : "danger"}
            onClick={run(onToggleTrash)}
          >
            {isTrashed ? "Restore board" : "Move to trash"}
          </MenuItem>
          {isTrashed ? (
            <MenuItem
              icon={Delete02Icon}
              tone="danger"
              onClick={run(onDeleteForever)}
            >
              Delete permanently
            </MenuItem>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
