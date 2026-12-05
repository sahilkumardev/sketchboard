"use client";

import {
  ArrowUpDownIcon,
  Clock01Icon,
  Delete02Icon,
  MoreVerticalIcon,
  PencilEdit01Icon,
  PlusSignIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";

import { BoneyardSkeleton } from "@/components/boneyard";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icon } from "@/components/ui/icon";
import {
  BOARD_SORT_LABELS,
  BOARD_SORT_OPTIONS,
  type BoardItem,
  type BoardSortOption,
  formatBoardTimestamp,
} from "@/features/boards/lib/board-types";

interface BoardsOverviewProps {
  organizationName: string;
  isSyncingBoards: boolean;
  allBoards: readonly BoardItem[];
  selectedBoardId: string | null;
  sortBy: BoardSortOption;
  onSortChange: (sort: BoardSortOption) => void;
  onOpenBoard: (board: BoardItem, focusRename?: boolean) => void;
  onInspectForTrash: (board: BoardItem) => void;
  onCreateBoard: () => void;
}

export function BoardsOverview({
  organizationName,
  isSyncingBoards,
  allBoards,
  selectedBoardId,
  sortBy,
  onSortChange,
  onOpenBoard,
  onInspectForTrash,
  onCreateBoard,
}: BoardsOverviewProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
            {organizationName}
          </h1>
          <p className="font-mono text-xs tabular-nums text-muted-foreground">
            {allBoards.length} {allBoards.length === 1 ? "board" : "boards"}
          </p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={`Sort boards, current: ${BOARD_SORT_LABELS[sortBy]}`}
            className={buttonVariants({
              variant: "secondary",
              size: "sm",
              className: "gap-2",
            })}
          >
            <Icon icon={ArrowUpDownIcon} size={15} strokeWidth={1.75} />
            <span>Sort: {BOARD_SORT_LABELS[sortBy]}</span>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="min-w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Sort board</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                value={sortBy}
                onValueChange={(value) =>
                  onSortChange(value as BoardSortOption)
                }
              >
                {BOARD_SORT_OPTIONS.map((option) => (
                  <DropdownMenuRadioItem
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <BoneyardSkeleton
        name="organization-boards-main"
        loading={isSyncingBoards}
        select="viewport"
      >
        {allBoards.length > 0 ? (
          <ul className="space-y-3">
            {allBoards.map((board) => {
              const isSelected = board.id === selectedBoardId;

              return (
                <li
                  key={board.id}
                  className={cn(
                    "flex items-center gap-2 rounded-2xl border pe-2 transition-colors duration-150",
                    isSelected
                      ? "border-border-strong bg-paper"
                      : "border-border bg-card hover:border-border-strong",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => onOpenBoard(board, false)}
                    className={cn(
                      "flex min-h-16 min-w-0 flex-1 cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-3.5 text-start",
                      "[-webkit-tap-highlight-color:transparent]",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
                    )}
                  >
                    <span className="min-w-0 space-y-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-base font-medium text-foreground">
                          {board.title}
                        </span>
                        {isSelected ? (
                          <span
                            aria-hidden="true"
                            className="size-1.5 shrink-0 rounded-full bg-accent"
                          />
                        ) : null}
                      </span>
                      <span className="block truncate text-xs tabular-nums text-muted-foreground">
                        {board.createdByName
                          ? `By ${board.createdByName} · `
                          : ""}
                        Updated {formatBoardTimestamp(board.updatedAt)}
                      </span>
                    </span>

                    <span className="hidden shrink-0 rounded-lg border border-border bg-paper px-2.5 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
                      Open
                    </span>
                  </button>

                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label={`Board actions for ${board.title}`}
                      className={buttonVariants({
                        variant: "ghost",
                        size: "icon",
                      })}
                    >
                      <Icon
                        icon={MoreVerticalIcon}
                        size={18}
                        strokeWidth={1.75}
                      />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" className="min-w-48">
                      <DropdownMenuItem
                        onClick={() => onOpenBoard(board, false)}
                      >
                        <Icon icon={Clock01Icon} size={16} strokeWidth={1.75} />
                        <span>Open board</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onOpenBoard(board, true)}
                      >
                        <Icon
                          icon={PencilEdit01Icon}
                          size={16}
                          strokeWidth={1.75}
                        />
                        <span>Rename board</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => onInspectForTrash(board)}
                      >
                        <Icon
                          icon={Delete02Icon}
                          size={16}
                          strokeWidth={1.75}
                        />
                        <span>Move to trash…</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </li>
              );
            })}
          </ul>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>
                <h2 className="text-balance text-base font-medium text-foreground">
                  No boards in {organizationName} yet
                </h2>
              </CardTitle>
              <CardDescription className="max-w-[50ch]">
                Create your first board to organize sketches, architecture
                diagrams, and reviews inside this organization.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button type="button" variant="accent" onClick={onCreateBoard}>
                <Icon icon={PlusSignIcon} size={16} strokeWidth={2} />
                <span>Create board</span>
              </Button>
            </CardFooter>
          </Card>
        )}
      </BoneyardSkeleton>
    </div>
  );
}
