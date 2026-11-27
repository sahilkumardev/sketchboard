"use client";

import { useRouter } from "next/navigation";
import { useDeferredValue, useMemo, useState, useTransition } from "react";

import { authClient } from "@/features/auth/client/auth-client";
import {
  createBoardAction,
  deleteBoardPermanentlyAction,
  toggleBoardTrashAction,
} from "@/features/workspace/actions/board-action";
import type { BoardActionHandlers } from "@/features/workspace/components/board-actions-menu";
import {
  BoardEmptyState,
  BoardGrid,
  BoardTable,
} from "@/features/workspace/components/board-views";
import { CreateBoardDialog } from "@/features/workspace/components/create-board-dialog";
import { QuickStartTemplates } from "@/features/workspace/components/quick-start-templates";
import { WorkspaceHeader } from "@/features/workspace/components/workspace-header";
import { WorkspaceSidebar } from "@/features/workspace/components/workspace-sidebar";
import {
  countBoards,
  selectBoards,
} from "@/features/workspace/lib/board-selectors";
import {
  ACTIVE_BOARD_LIMIT,
  getBoardHref,
  SECTION_LABELS,
} from "@/features/workspace/lib/constants";
import type {
  ActionResult,
  CreateBoardInput,
  NavSection,
  SortOption,
  ViewMode,
  WorkspaceDashboardData,
} from "@/features/workspace/lib/types";
import type { CanvasTheme, SketchPreset } from "@/generated/client";
import { useToast } from "@/hooks/use-toast";

const NETWORK_ERROR_MESSAGE = "Network error. Check your connection and retry.";

interface CreateDialogState {
  theme: CanvasTheme;
  preset: SketchPreset;
}

export function WorkspaceShell({ data }: { data: WorkspaceDashboardData }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const { toastMessage, showToast } = useToast();

  const [activeSection, setActiveSection] = useState<NavSection>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortOption>("updated");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [createDialog, setCreateDialog] = useState<CreateDialogState | null>(
    null,
  );

  const deferredSearchQuery = useDeferredValue(searchQuery);

  const counts = useMemo(() => countBoards(data.boards), [data.boards]);
  const visibleBoards = useMemo(
    () =>
      selectBoards(data.boards, {
        section: activeSection,
        query: deferredSearchQuery,
        sortBy,
      }),
    [data.boards, activeSection, deferredSearchQuery, sortBy],
  );

  const canCreateBoard = (counts.all ?? 0) < ACTIVE_BOARD_LIMIT;
  const showTemplates =
    (activeSection === "all" || activeSection === "recent") && !searchQuery;

  function runBoardAction<T>(
    action: () => Promise<ActionResult<T>>,
    onSuccess: (result: T) => void,
  ) {
    startTransition(async () => {
      try {
        const result = await action();
        if (result.ok) {
          onSuccess(result.data);
        } else {
          showToast(result.error);
        }
      } catch {
        showToast(NETWORK_ERROR_MESSAGE);
      }
    });
  }

  const openCreateDialog = (
    theme: CanvasTheme = "DOT",
    preset: SketchPreset = "BLANK",
  ) => setCreateDialog({ theme, preset });

  const handleCreateBoard = (input: CreateBoardInput) =>
    runBoardAction(
      () => createBoardAction(input),
      (board) => {
        setCreateDialog(null);
        showToast(`Created "${board.name}"`);
        router.push(getBoardHref(board.slug));
      },
    );

  const handleSwitchOrganization = (organizationId: string) =>
    startTransition(async () => {
      try {
        const { error } = await authClient.organization.setActive({
          organizationId,
        });
        if (error) {
          showToast("Couldn't switch workspace. Please try again.");
          return;
        }
        router.refresh();
      } catch {
        showToast(NETWORK_ERROR_MESSAGE);
      }
    });

  const boardActions: BoardActionHandlers = {
    onToggleTrash: (board) =>
      runBoardAction(
        () => toggleBoardTrashAction(board.id),
        ({ isTrashed }) =>
          showToast(
            isTrashed
              ? `Moved "${board.name}" to trash`
              : `Restored "${board.name}"`,
          ),
      ),
    onDeleteForever: (board) =>
      runBoardAction(
        () => deleteBoardPermanentlyAction(board.id),
        () => showToast(`Permanently deleted "${board.name}"`),
      ),
  };

  const sectionLabel = SECTION_LABELS[activeSection];

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
      <WorkspaceSidebar
        data={data}
        activeSection={activeSection}
        counts={counts}
        isMobileOpen={isMobileNavOpen}
        isBusy={isPending}
        canCreateBoard={canCreateBoard}
        onSelectSection={(section) => {
          setActiveSection(section);
          setIsMobileNavOpen(false);
        }}
        onCreateBoard={() => openCreateDialog()}
        onSwitchOrganization={handleSwitchOrganization}
        onCloseMobile={() => setIsMobileNavOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <WorkspaceHeader
          organizationName={data.activeOrganization.name}
          sectionLabel={sectionLabel}
          searchQuery={searchQuery}
          sortBy={sortBy}
          viewMode={viewMode}
          onSearchQueryChange={setSearchQuery}
          onSortByChange={setSortBy}
          onViewModeChange={setViewMode}
          onOpenMobileNav={() => setIsMobileNavOpen(true)}
        />

        <main
          aria-busy={isPending}
          className="flex-1 overflow-y-auto px-4 py-6 lg:px-8"
        >
          {showTemplates ? (
            <QuickStartTemplates
              disabled={!canCreateBoard || isPending}
              onSelect={openCreateDialog}
            />
          ) : null}

          <div className="mb-4 flex items-center gap-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {sectionLabel}
            </h2>
            <span className="border border-border bg-card px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
              {visibleBoards.length}
            </span>
          </div>

          {visibleBoards.length === 0 ? (
            <BoardEmptyState
              section={activeSection}
              canCreate={canCreateBoard}
              onCreate={() => openCreateDialog()}
            />
          ) : viewMode === "grid" ? (
            <BoardGrid
              boards={visibleBoards}
              isBusy={isPending}
              actions={boardActions}
            />
          ) : (
            <BoardTable
              boards={visibleBoards}
              isBusy={isPending}
              actions={boardActions}
            />
          )}
        </main>
      </div>

      {createDialog ? (
        <CreateBoardDialog
          initialTheme={createDialog.theme}
          initialPreset={createDialog.preset}
          isPending={isPending}
          onClose={() => setCreateDialog(null)}
          onSubmit={handleCreateBoard}
        />
      ) : null}

      {toastMessage ? (
        <output className="fixed bottom-5 right-5 z-50 flex items-center gap-2 border border-foreground bg-foreground px-3.5 py-2.5 text-xs font-medium text-background shadow-lg">
          <span className="size-1.5 bg-primary" />
          {toastMessage}
        </output>
      ) : null}
    </div>
  );
}
