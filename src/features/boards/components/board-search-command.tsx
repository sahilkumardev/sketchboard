"use client";

import {
  ArrowRight02Icon,
  Cancel01Icon,
  CornerDownLeftIcon,
  PlusSignIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import {
  type BoardItem,
  filterBoardsByQuery,
} from "@/features/boards/lib/board-types";

interface BoardSearchTriggerProps {
  disabled?: boolean;
  onOpen: () => void;
  className?: string;
}

export function BoardSearchTrigger({
  disabled = false,
  onOpen,
  className,
}: BoardSearchTriggerProps) {
  React.useEffect(() => {
    if (disabled) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.shiftKey ||
        event.key.toLowerCase() !== "k" ||
        !(event.metaKey || event.ctrlKey)
      ) {
        return;
      }

      event.preventDefault();
      onOpen();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [disabled, onOpen]);

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onOpen}
      aria-label="Search boards"
      aria-keyshortcuts="Meta+K Control+K"
      className={cn(
        "flex h-9 w-full min-w-0 cursor-pointer items-center justify-between gap-2.5 rounded-xl border border-sidebar-border bg-background px-3 text-sm text-muted-foreground",
        "[-webkit-tap-highlight-color:transparent]",
        "transition-[color,background-color,border-color,scale] duration-150 ease-out",
        "motion-safe:not-disabled:active:scale-[0.98] motion-reduce:transition-[color,background-color,border-color]",
        "hover:border-border-strong hover:bg-paper hover:text-foreground",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      <span className="flex min-w-0 items-center gap-2">
        <Icon icon={Search01Icon} size={15} strokeWidth={1.75} />
        <span className="truncate">Search boards…</span>
      </span>

      <kbd className="shrink-0 rounded-md border border-border bg-paper px-1.5 py-0.5 font-mono text-[11px] leading-none text-muted-foreground">
        ⌘K
      </kbd>
    </button>
  );
}

interface BoardSearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  boards: readonly BoardItem[];
  hasActiveOrganization: boolean;
  onSelectBoard: (board: BoardItem) => void;
  onCreateBoard: () => void;
}

export function BoardSearchDialog({
  open,
  onOpenChange,
  boards,
  hasActiveOrganization,
  onSelectBoard,
  onCreateBoard,
}: BoardSearchDialogProps) {
  const listboxId = React.useId();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const optionRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);

  const filteredBoards = React.useMemo(
    () => filterBoardsByQuery(boards, query),
    [boards, query],
  );

  const clampedActiveIndex =
    filteredBoards.length > 0
      ? Math.min(activeIndex, filteredBoards.length - 1)
      : -1;

  const activeBoard =
    clampedActiveIndex >= 0 ? filteredBoards[clampedActiveIndex] : undefined;

  const activeOptionId = activeBoard
    ? `${listboxId}-option-${activeBoard.id}`
    : undefined;

  React.useEffect(() => {
    if (!open) {
      return;
    }

    setQuery("");
    setActiveIndex(0);

    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  React.useEffect(() => {
    if (clampedActiveIndex >= 0) {
      optionRefs.current[clampedActiveIndex]?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [clampedActiveIndex]);

  function handleSelect(board: BoardItem) {
    onOpenChange(false);
    onSelectBoard(board);
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (filteredBoards.length === 0) {
      if (
        event.key === "Enter" &&
        !event.nativeEvent.isComposing &&
        event.keyCode !== 229 &&
        hasActiveOrganization
      ) {
        event.preventDefault();
        onOpenChange(false);
        onCreateBoard();
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault();
        setActiveIndex((prev) =>
          prev + 1 >= filteredBoards.length ? 0 : prev + 1,
        );
        break;
      }
      case "ArrowUp": {
        event.preventDefault();
        setActiveIndex((prev) =>
          prev - 1 < 0 ? filteredBoards.length - 1 : prev - 1,
        );
        break;
      }
      case "Home": {
        event.preventDefault();
        setActiveIndex(0);
        break;
      }
      case "End": {
        event.preventDefault();
        setActiveIndex(filteredBoards.length - 1);
        break;
      }
      case "Enter": {
        if (event.nativeEvent.isComposing || event.keyCode === 229) {
          return;
        }
        if (activeBoard) {
          event.preventDefault();
          handleSelect(activeBoard);
        }
        break;
      }
      default:
        break;
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="top-[14%] flex max-h-[76dvh] translate-y-0 flex-col gap-0 overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-2xl sm:top-[18%] sm:max-w-lg"
      >
        <DialogTitle className="sr-only">Search boards</DialogTitle>
        <DialogDescription className="sr-only">
          Filter boards in the active organization and press Enter to open.
        </DialogDescription>

        <div className="shrink-0 p-2.5">
          <div className="flex items-center gap-2 rounded-xl border border-border-strong/50 bg-paper px-3 focus-within:border-border-strong">
            <Icon
              icon={Search01Icon}
              size={16}
              strokeWidth={1.75}
              className="shrink-0 text-muted-foreground"
            />
            <input
              ref={inputRef}
              type="text"
              inputMode="search"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={true}
              aria-controls={filteredBoards.length > 0 ? listboxId : undefined}
              aria-activedescendant={activeOptionId}
              aria-label="Search boards"
              placeholder="Search boards…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              className="h-10 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => {
                  setQuery("");
                  setActiveIndex(0);
                  inputRef.current?.focus();
                }}
                className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors duration-150 hover:bg-card hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <Icon icon={Cancel01Icon} size={14} strokeWidth={2} />
              </button>
            ) : null}
          </div>
        </div>

        <div className="workspace-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pb-2.5">
          <p className="px-2.5 pt-1 pb-1.5 text-xs font-medium text-muted-foreground">
            Boards
          </p>

          {filteredBoards.length > 0 ? (
            <div
              id={listboxId}
              role="listbox"
              aria-label="Boards"
              className="space-y-0.5"
            >
              {filteredBoards.map((board, index) => {
                const isActive = index === clampedActiveIndex;

                return (
                  <button
                    key={board.id}
                    id={`${listboxId}-option-${board.id}`}
                    ref={(node) => {
                      optionRefs.current[index] = node;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => handleSelect(board)}
                    className={cn(
                      "flex min-h-10 w-full cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 text-start text-sm",
                      "[-webkit-tap-highlight-color:transparent]",
                      "transition-[color,background-color,border-color] duration-150 ease-out",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
                      isActive
                        ? "border-border-strong/50 bg-paper font-medium text-foreground"
                        : "border-transparent text-foreground/90 hover:bg-paper/60",
                    )}
                  >
                    <Icon
                      icon={ArrowRight02Icon}
                      size={16}
                      strokeWidth={1.75}
                      className={cn(
                        "shrink-0 transition-colors duration-150",
                        isActive ? "text-foreground" : "text-muted-foreground",
                      )}
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {board.title}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed border-border bg-paper/40 px-4 py-5 text-sm">
              <p className="text-pretty text-muted-foreground">
                {!hasActiveOrganization
                  ? "Select an organization to search its boards."
                  : query.trim()
                    ? `No boards match “${query.trim()}”.`
                    : "No boards yet. Create your first board to start."}
              </p>
              {hasActiveOrganization ? (
                <Button
                  type="button"
                  variant="accent"
                  size="sm"
                  onClick={() => {
                    onOpenChange(false);
                    onCreateBoard();
                  }}
                >
                  <Icon icon={PlusSignIcon} size={15} strokeWidth={2} />
                  <span>Create board</span>
                </Button>
              ) : null}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border bg-paper/70 px-3.5 py-2.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <kbd className="inline-flex size-5 items-center justify-center rounded-md border border-border bg-card text-foreground">
              <Icon icon={CornerDownLeftIcon} size={12} strokeWidth={2} />
            </kbd>
            <span>Go to Board</span>
          </div>

          {filteredBoards.length > 0 ? (
            <span className="font-mono tabular-nums">
              {filteredBoards.length}{" "}
              {filteredBoards.length === 1 ? "board" : "boards"}
            </span>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
