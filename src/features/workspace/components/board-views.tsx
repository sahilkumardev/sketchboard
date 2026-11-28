"use client"

import {
  ArrowUpRight01Icon,
  Delete02Icon,
  Folder01Icon,
  Menu01Icon,
  RefreshIcon,
} from "@hugeicons/core-free-icons"
import Link from "next/link"
import { memo } from "react"

import { RelativeTime } from "@/components/relative-time"
import { Icon } from "@/components/ui/icons"
import { BoardActionsMenu } from "@/features/workspace/components/board-actions-menu"
import { BoardThumbnail } from "@/features/workspace/components/board-thumbnail"
import {
  useFilteredWorkspaceBoards,
  useIsWorkspaceMutationPending,
  useWorkspaceActions,
  useWorkspaceData,
  useWorkspaceUIStore,
} from "@/features/workspace/context/workspace-provider"
import {
  buildWorkspaceBoardHref,
  KEYBOARD_FOCUS_OUTLINE,
  SECTION_LABELS,
} from "@/features/workspace/lib/constants"
import type {
  NavSection,
  WorkspaceBoardSummary,
} from "@/features/workspace/lib/types"
import { cn } from "@/lib/utils"

const BoardGridCard = memo(function BoardGridCard({
  board,
}: {
  board: WorkspaceBoardSummary
}) {
  const isTrashed = board.deletedAt !== null

  return (
    <article className="group relative flex flex-col border border-border bg-card transition-colors hover:border-foreground">
      <div className="border-b border-border">
        <BoardThumbnail theme={board.canvasTheme} preset={board.sketchPreset} />
      </div>

      <div className="flex flex-1 flex-col justify-between p-2.5">
        <div className="flex items-start justify-between gap-1.5">
          <div className="min-w-0">
            <h3 className="truncate text-xs font-semibold">
              {isTrashed ? (
                <span className="block max-w-full truncate text-muted-foreground">
                  {board.name}
                </span>
              ) : (
                <Link
                  href={buildWorkspaceBoardHref(board.slug)}
                  className={cn(
                    "block max-w-full truncate transition-colors after:absolute after:inset-0 group-hover:text-primary",
                    KEYBOARD_FOCUS_OUTLINE
                  )}
                >
                  {board.name}
                </Link>
              )}
            </h3>
            <p className="mt-1 truncate text-[11px] text-muted-foreground">
              <RelativeTime isoDate={board.updatedAt} /> · {board.elementsCount}
            </p>
          </div>

          <BoardActionsMenu board={board} />
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2 text-[10px] text-muted-foreground">
          <span className="uppercase tracking-wider">{board.canvasTheme}</span>
          <span className="inline-flex items-center gap-0.5 font-medium transition-colors group-hover:text-foreground">
            {isTrashed ? "Trash" : "Open"}
            {isTrashed ? null : (
              <Icon icon={ArrowUpRight01Icon} size={11} strokeWidth={2} />
            )}
          </span>
        </div>
      </div>
    </article>
  )
})

function BoardGrid({ boards }: { boards: readonly WorkspaceBoardSummary[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {boards.map((board) => (
        <BoardGridCard key={board.id} board={board} />
      ))}
    </div>
  )
}

function BoardList({ boards }: { boards: readonly WorkspaceBoardSummary[] }) {
  const { toggleBoardTrash, deleteBoardPermanently } = useWorkspaceActions()
  const isMutationPending = useIsWorkspaceMutationPending()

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
            const isTrashed = board.deletedAt !== null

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
                      {isTrashed ? (
                        <span className="block truncate font-semibold text-muted-foreground">
                          {board.name}
                        </span>
                      ) : (
                        <Link
                          href={buildWorkspaceBoardHref(board.slug)}
                          className={cn(
                            "block truncate font-semibold transition-colors hover:text-primary",
                            KEYBOARD_FOCUS_OUTLINE
                          )}
                        >
                          {board.name}
                        </Link>
                      )}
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
                  <div className="inline-flex items-center justify-end gap-1">
                    <button
                      type="button"
                      disabled={isMutationPending}
                      onClick={() => toggleBoardTrash(board)}
                      aria-label={
                        isTrashed
                          ? `Restore ${board.name}`
                          : `Move ${board.name} to trash`
                      }
                      className={cn(
                        "inline-flex size-7 items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-50",
                        KEYBOARD_FOCUS_OUTLINE
                      )}
                    >
                      <Icon
                        icon={isTrashed ? RefreshIcon : Delete02Icon}
                        size={14}
                        strokeWidth={1.75}
                      />
                    </button>
                    {isTrashed ? (
                      <button
                        type="button"
                        disabled={isMutationPending}
                        onClick={() => deleteBoardPermanently(board)}
                        aria-label={`Delete ${board.name} permanently`}
                        className={cn(
                          "inline-flex size-7 items-center justify-center text-destructive hover:bg-destructive/10 disabled:opacity-50",
                          KEYBOARD_FOCUS_OUTLINE
                        )}
                      >
                        <Icon
                          icon={Delete02Icon}
                          size={14}
                          strokeWidth={1.75}
                        />
                      </button>
                    ) : null}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

const EMPTY_STATE_MESSAGE_BY_SECTION: Record<NavSection, string> = {
  all: "Create a sketchboard to start mapping diagrams and ideas.",
  recent: "Create a sketchboard to start mapping diagrams and ideas.",
  trash: "Your trash is empty.",
  shared: "Shared boards are in beta and still under development.",
  starred: "Starred boards are in beta and still under development.",
}

function BoardEmptyState() {
  const { canCreateBoard } = useWorkspaceData()
  const isMutationPending = useIsWorkspaceMutationPending()
  const activeSection = useWorkspaceUIStore((state) => state.activeSection)
  const openCreateBoardPrompt = useWorkspaceUIStore(
    (state) => state.openCreateBoardPrompt
  )
  const shouldShowCreateButton =
    activeSection === "all" || activeSection === "recent"

  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-input bg-card px-6 py-16 text-center">
      <div className="mb-3 flex size-10 items-center justify-center border border-border bg-paper text-muted-foreground">
        <Icon icon={Folder01Icon} size={20} strokeWidth={1.75} />
      </div>
      <p className="text-sm font-semibold">No boards found</p>
      <p className="mt-1 max-w-xs text-xs text-muted-foreground">
        {EMPTY_STATE_MESSAGE_BY_SECTION[activeSection]}
      </p>
      {shouldShowCreateButton ? (
        <button
          type="button"
          disabled={!canCreateBoard || isMutationPending}
          onClick={() => openCreateBoardPrompt("BLANK")}
          className={cn(
            "mt-4 bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:opacity-90 disabled:opacity-50",
            KEYBOARD_FOCUS_OUTLINE
          )}
        >
          Create first board
        </button>
      ) : null}
    </div>
  )
}

export function WorkspaceBoardCollection() {
  const activeSection = useWorkspaceUIStore((state) => state.activeSection)
  const viewMode = useWorkspaceUIStore((state) => state.viewMode)
  const openMobileNav = useWorkspaceUIStore((state) => state.openMobileNav)
  const visibleBoards = useFilteredWorkspaceBoards()

  return (
    <>
      <div className="mb-5 flex items-center gap-2.5">
        <button
          type="button"
          onClick={openMobileNav}
          aria-label="Open navigation menu"
          className={cn(
            "flex size-8 items-center justify-center border border-border bg-card text-foreground lg:hidden",
            KEYBOARD_FOCUS_OUTLINE
          )}
        >
          <Icon icon={Menu01Icon} size={16} strokeWidth={1.75} />
        </button>
        <h1 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {SECTION_LABELS[activeSection]}
        </h1>
        <span className="border border-border bg-card px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
          {visibleBoards.length}
        </span>
      </div>

      {visibleBoards.length === 0 ? (
        <BoardEmptyState />
      ) : viewMode === "list" ? (
        <BoardList boards={visibleBoards} />
      ) : (
        <BoardGrid boards={visibleBoards} />
      )}
    </>
  )
}
