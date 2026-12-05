"use client";

import {
  ArrowUpDownIcon,
  ArrowUpRight01Icon,
  Delete02Icon,
  MoreVerticalIcon,
  PencilEdit01Icon,
  PlusSignIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";
import Link from "next/link";

import { BoardThumbnail } from "@/boards/components/board-thumbnail";
import {
  BOARD_SORT_LABELS,
  BOARD_SORT_OPTIONS,
  type BoardItem,
  type BoardSortOption,
  buildBoardHref,
  formatBoardTimestamp,
  STARTER_LAYOUT_OPTIONS,
} from "@/boards/lib/board-types";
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
import type { SketchPreset } from "@/generated/client";

interface BoardsOverviewProps {
  organizationName: string;
  isSyncingBoards: boolean;
  allBoards: readonly BoardItem[];
  selectedBoardId: string | null;
  sortBy: BoardSortOption;
  onSortChange: (sort: BoardSortOption) => void;
  onOpenBoard: (board: BoardItem, focusRename?: boolean) => void;
  onInspectBoard: (board: BoardItem, focusRename?: boolean) => void;
  onCreateBoard: (preset?: SketchPreset) => void;
}

export function BoardsOverview({
  organizationName,
  isSyncingBoards,
  allBoards,
  selectedBoardId,
  sortBy,
  onSortChange,
  onOpenBoard,
  onInspectBoard,
  onCreateBoard,
}: BoardsOverviewProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
            {organizationName}
          </h1>
          <p className="font-mono text-xs tabular-nums text-muted-foreground">
            {allBoards.length} {allBoards.length === 1 ? "board" : "boards"}
          </p>
        </div>

        <div className="flex items-center gap-2">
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

          <Button
            type="button"
            variant="accent"
            size="sm"
            onClick={() => onCreateBoard("BLANK")}
          >
            <Icon icon={PlusSignIcon} size={15} strokeWidth={2} />
            <span>New board</span>
          </Button>
        </div>
      </div>

      <section aria-label="Starter templates" className="space-y-3">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Start from a template
        </h2>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {STARTER_LAYOUT_OPTIONS.map((template) => (
            <button
              key={template.value}
              type="button"
              onClick={() => onCreateBoard(template.value)}
              className={cn(
                "group flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-2.5 text-start",
                "[-webkit-tap-highlight-color:transparent] transition-colors duration-150",
                "hover:border-border-strong hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
              )}
            >
              <BoardThumbnail theme="DOT" preset={template.value} compact />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-medium text-foreground">
                  {template.label}
                </span>
                <span className="block truncate text-[11px] text-muted-foreground">
                  Create
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <BoneyardSkeleton
        name="organization-boards-main"
        loading={isSyncingBoards}
        select="viewport"
      >
        {allBoards.length > 0 ? (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {allBoards.map((board) => {
              const isSelected = board.id === selectedBoardId;
              const boardHref = buildBoardHref(board.id);

              return (
                <li
                  key={board.id}
                  className={cn(
                    "group relative flex flex-col overflow-hidden rounded-2xl border transition-colors duration-150",
                    isSelected
                      ? "border-border-strong bg-paper"
                      : "border-border bg-card hover:border-border-strong",
                  )}
                >
                  <div className="border-b border-border">
                    <BoardThumbnail
                      theme={board.canvasTheme}
                      preset={board.sketchPreset}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 space-y-1">
                        <h3 className="flex items-center gap-2 text-base font-medium text-foreground">
                          <Link
                            href={boardHref}
                            onClick={() => onOpenBoard(board, false)}
                            className={cn(
                              "truncate transition-colors after:absolute after:inset-0 group-hover:text-accent",
                              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
                            )}
                          >
                            {board.title}
                          </Link>
                          {isSelected ? (
                            <span
                              aria-hidden="true"
                              className="size-1.5 shrink-0 rounded-full bg-accent"
                            />
                          ) : null}
                        </h3>
                        <p className="truncate text-xs tabular-nums text-muted-foreground">
                          {formatBoardTimestamp(board.updatedAt)} ·{" "}
                          {board.elementsCount}{" "}
                          {board.elementsCount === 1 ? "item" : "items"}
                        </p>
                      </div>

                      <div className="relative z-10">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            aria-label={`Board actions for ${board.title}`}
                            className={buttonVariants({
                              variant: "ghost",
                              size: "icon-sm",
                            })}
                          >
                            <Icon
                              icon={MoreVerticalIcon}
                              size={16}
                              strokeWidth={1.75}
                            />
                          </DropdownMenuTrigger>

                          <DropdownMenuContent align="end" className="min-w-48">
                            <DropdownMenuItem
                              onClick={() => onOpenBoard(board, false)}
                            >
                              <Icon
                                icon={ArrowUpRight01Icon}
                                size={16}
                                strokeWidth={1.75}
                              />
                              <span>Open canvas</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onInspectBoard(board, true)}
                            >
                              <Icon
                                icon={PencilEdit01Icon}
                                size={16}
                                strokeWidth={1.75}
                              />
                              <span>Rename or details</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              variant="destructive"
                              onClick={() => onInspectBoard(board, false)}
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
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-border/70 pt-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      <span>{board.canvasTheme}</span>
                      <span className="inline-flex items-center gap-1 transition-colors group-hover:text-foreground">
                        <span>Open</span>
                        <Icon
                          icon={ArrowUpRight01Icon}
                          size={12}
                          strokeWidth={2}
                        />
                      </span>
                    </div>
                  </div>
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
                Create your first board or pick a starter template above to
                begin drawing inside this organization.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button
                type="button"
                variant="accent"
                onClick={() => onCreateBoard("BLANK")}
              >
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
