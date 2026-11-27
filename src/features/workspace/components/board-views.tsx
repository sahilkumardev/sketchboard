import {
  ArrowUpRight01Icon,
  Delete02Icon,
  Folder01Icon,
  RefreshIcon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";

import { RelativeTime } from "@/components/relative-time";
import { Icon } from "@/components/ui/icons";
import {
  type BoardActionHandlers,
  BoardActionsMenu,
} from "@/features/workspace/components/board-actions-menu";
import { BoardThumbnail } from "@/features/workspace/components/board-thumbnail";
import { FOCUS_RING, getBoardHref } from "@/features/workspace/lib/constants";
import type {
  NavSection,
  WorkspaceBoardItem,
} from "@/features/workspace/lib/types";
import { cn } from "@/lib/utils";

interface BoardViewProps {
  boards: readonly WorkspaceBoardItem[];
  isBusy: boolean;
  actions: BoardActionHandlers;
}

function BoardCard({
  board,
  isBusy,
  actions,
}: {
  board: WorkspaceBoardItem;
  isBusy: boolean;
  actions: BoardActionHandlers;
}) {
  return (
    <article className="group relative flex flex-col border border-border bg-card transition-colors hover:border-foreground">
      <div className="border-b border-border">
        <BoardThumbnail theme={board.canvasTheme} preset={board.sketchPreset} />
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold">
              <Link
                href={getBoardHref(board.slug)}
                className={cn(
                  "block max-w-full truncate transition-colors after:absolute after:inset-0 group-hover:text-primary",
                  FOCUS_RING,
                )}
              >
                {board.name}
              </Link>
            </h3>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Edited <RelativeTime isoDate={board.updatedAt} /> ·{" "}
              {board.elementsCount} items
            </p>
          </div>

          <BoardActionsMenu board={board} disabled={isBusy} {...actions} />
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
          <span className="uppercase tracking-wider">{board.canvasTheme}</span>
          <span className="inline-flex items-center gap-1 font-medium transition-colors group-hover:text-foreground">
            Open canvas
            <Icon icon={ArrowUpRight01Icon} size={12} strokeWidth={2} />
          </span>
        </div>
      </div>
    </article>
  );
}

export function BoardGrid({ boards, isBusy, actions }: BoardViewProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {boards.map((board) => (
        <BoardCard
          key={board.id}
          board={board}
          isBusy={isBusy}
          actions={actions}
        />
      ))}
    </div>
  );
}

export function BoardTable({ boards, isBusy, actions }: BoardViewProps) {
  return (
    <div className="overflow-x-auto border border-border bg-card">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-border bg-paper text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <th scope="col" className="px-4 py-2.5">
              Board
            </th>
            <th scope="col" className="hidden px-4 py-2.5 sm:table-cell">
              Surface
            </th>
            <th scope="col" className="px-4 py-2.5">
              Updated
            </th>
            <th scope="col" className="px-4 py-2.5 text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {boards.map((board) => {
            const isTrashed = board.deletedAt !== null;
            return (
              <tr key={board.id} className="transition-colors hover:bg-paper">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <BoardThumbnail
                      theme={board.canvasTheme}
                      preset={board.sketchPreset}
                      compact
                    />
                    <div className="min-w-0">
                      <Link
                        href={getBoardHref(board.slug)}
                        className={cn(
                          "block truncate font-semibold transition-colors hover:text-primary",
                          FOCUS_RING,
                        )}
                      >
                        {board.name}
                      </Link>
                      <p className="text-[11px] text-muted-foreground">
                        {board.elementsCount} elements
                      </p>
                    </div>
                  </div>
                </td>
                <td className="hidden px-4 py-3 uppercase tracking-wider text-muted-foreground sm:table-cell">
                  {board.canvasTheme}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  <RelativeTime isoDate={board.updatedAt} />
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => actions.onToggleTrash(board)}
                    aria-label={
                      isTrashed ? "Restore board" : "Move board to trash"
                    }
                    className={cn(
                      "inline-flex size-7 items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-50",
                      FOCUS_RING,
                    )}
                  >
                    <Icon
                      icon={isTrashed ? RefreshIcon : Delete02Icon}
                      size={14}
                      strokeWidth={1.75}
                    />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const EMPTY_STATE_COPY: Record<NavSection, string> = {
  all: "Create a sketchboard to start mapping diagrams and ideas.",
  recent: "Create a sketchboard to start mapping diagrams and ideas.",
  trash: "Your trash is empty.",
  shared: "Shared boards are in beta and still under development.",
  starred: "Starred boards are in beta and still under development.",
};

export function BoardEmptyState({
  section,
  canCreate,
  onCreate,
}: {
  section: NavSection;
  canCreate: boolean;
  onCreate: () => void;
}) {
  const showCreateButton = section === "all" || section === "recent";

  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-input bg-card px-6 py-16 text-center">
      <div className="mb-3 flex size-10 items-center justify-center border border-border bg-paper text-muted-foreground">
        <Icon icon={Folder01Icon} size={20} strokeWidth={1.75} />
      </div>
      <p className="text-sm font-semibold">No boards found</p>
      <p className="mt-1 max-w-xs text-xs text-muted-foreground">
        {EMPTY_STATE_COPY[section]}
      </p>
      {showCreateButton ? (
        <button
          type="button"
          disabled={!canCreate}
          onClick={onCreate}
          className={cn(
            "mt-4 bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:opacity-90 disabled:opacity-50",
            FOCUS_RING,
          )}
        >
          Create first board
        </button>
      ) : null}
    </div>
  );
}
