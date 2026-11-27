"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useDeferredValue,
  useMemo,
  useState,
  useTransition,
} from "react";

import { authClient } from "@/features/auth/client/auth-client";
import {
  createWorkspaceBoardAction,
  moveBoardToTrashOrRestoreAction,
  permanentlyDeleteTrashedBoardAction,
} from "@/features/workspace/actions/board-action";
import type { BoardMutationHandlers } from "@/features/workspace/components/board-actions-menu";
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
  countBoardsBySection,
  filterAndSortWorkspaceBoards,
} from "@/features/workspace/lib/board-selectors";
import {
  ACTIVE_BOARD_LIMIT,
  buildWorkspaceBoardHref,
  SECTION_LABELS,
} from "@/features/workspace/lib/constants";
import type {
  CreateBoardInput,
  NavSection,
  ServerActionResult,
  SortOption,
  ViewMode,
  WorkspaceBoardSummary,
  WorkspaceDashboardData,
} from "@/features/workspace/lib/types";
import type { CanvasTheme, SketchPreset } from "@/generated/client";
import { useToast } from "@/hooks/use-toast";

const NETWORK_ERROR_MESSAGE = "Network error. Check your connection and retry.";

interface CreateBoardDraft {
  theme: CanvasTheme;
  preset: SketchPreset;
}

export function WorkspaceShell({ data }: { data: WorkspaceDashboardData }) {
  const router = useRouter();
  const [isMutationPending, startMutationTransition] = useTransition();
  const { toastMessage, showToast } = useToast();

  const [activeSection, setActiveSection] = useState<NavSection>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortOption>("updated");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [createBoardDraft, setCreateBoardDraft] =
    useState<CreateBoardDraft | null>(null);

  const deferredSearchQuery = useDeferredValue(searchQuery);

  const activeOrganization = useMemo(
    () =>
      data.organizations.find(
        (organization) => organization.id === data.activeOrganizationId,
      ) ?? data.organizations[0],
    [data.organizations, data.activeOrganizationId],
  );

  const boardCounts = useMemo(
    () => countBoardsBySection(data.boards),
    [data.boards],
  );

  const visibleBoards = useMemo(
    () =>
      filterAndSortWorkspaceBoards(data.boards, {
        section: activeSection,
        searchQuery: deferredSearchQuery,
        sortBy,
      }),
    [data.boards, activeSection, deferredSearchQuery, sortBy],
  );

  const canCreateBoard = (boardCounts.all ?? 0) < ACTIVE_BOARD_LIMIT;
  const shouldShowQuickStartTemplates =
    (activeSection === "all" || activeSection === "recent") && !searchQuery;

  const executeServerBoardMutation = useCallback(
    <T,>(
      serverAction: () => Promise<ServerActionResult<T>>,
      onSuccess: (payload: T) => void,
    ) => {
      startMutationTransition(async () => {
        try {
          const result = await serverAction();
          if (result.ok) {
            onSuccess(result.data);
          } else {
            showToast(result.error);
          }
        } catch {
          showToast(NETWORK_ERROR_MESSAGE);
        }
      });
    },
    [showToast],
  );

  const openCreateBoardDialog = useCallback(
    (theme: CanvasTheme = "DOT", preset: SketchPreset = "BLANK") => {
      setCreateBoardDraft({ theme, preset });
    },
    [],
  );

  const closeCreateBoardDialog = useCallback(() => {
    setCreateBoardDraft(null);
  }, []);

  const handleCreateBoard = useCallback(
    (input: CreateBoardInput) => {
      executeServerBoardMutation(
        () => createWorkspaceBoardAction(input),
        (createdBoard) => {
          setCreateBoardDraft(null);
          showToast(`Created "${createdBoard.name}"`);
          router.push(buildWorkspaceBoardHref(createdBoard.slug));
        },
      );
    },
    [executeServerBoardMutation, router, showToast],
  );

  const handleSwitchOrganization = useCallback(
    (organizationId: string) => {
      startMutationTransition(async () => {
        try {
          const { error } = await authClient.organization.setActive({
            organizationId,
          });
          if (error) {
            showToast("Could not switch workspace. Please try again.");
            return;
          }
          router.refresh();
        } catch {
          showToast(NETWORK_ERROR_MESSAGE);
        }
      });
    },
    [router, showToast],
  );

  const handleSelectSection = useCallback((section: NavSection) => {
    setActiveSection(section);
    setIsMobileNavOpen(false);
  }, []);

  const handleOpenMobileNav = useCallback(() => setIsMobileNavOpen(true), []);
  const handleCloseMobileNav = useCallback(() => setIsMobileNavOpen(false), []);

  const boardMutationHandlers = useMemo<BoardMutationHandlers>(
    () => ({
      onToggleTrash: (board: WorkspaceBoardSummary) =>
        executeServerBoardMutation(
          () => moveBoardToTrashOrRestoreAction(board.id),
          ({ isTrashed }) =>
            showToast(
              isTrashed
                ? `Moved "${board.name}" to trash`
                : `Restored "${board.name}"`,
            ),
        ),
      onDeleteForever: (board: WorkspaceBoardSummary) =>
        executeServerBoardMutation(
          () => permanentlyDeleteTrashedBoardAction(board.id),
          () => showToast(`Permanently deleted "${board.name}"`),
        ),
    }),
    [executeServerBoardMutation, showToast],
  );

  if (!activeOrganization) {
    return null;
  }

  const activeSectionLabel = SECTION_LABELS[activeSection];

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
      <WorkspaceSidebar
        user={data.user}
        activeOrganization={activeOrganization}
        organizations={data.organizations}
        activeSection={activeSection}
        boardCounts={boardCounts}
        isMobileOpen={isMobileNavOpen}
        isBusy={isMutationPending}
        canCreateBoard={canCreateBoard}
        onSelectSection={handleSelectSection}
        onCreateBoard={() => openCreateBoardDialog()}
        onSwitchOrganization={handleSwitchOrganization}
        onCloseMobile={handleCloseMobileNav}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <WorkspaceHeader
          organizationName={activeOrganization.name}
          sectionLabel={activeSectionLabel}
          searchQuery={searchQuery}
          sortBy={sortBy}
          viewMode={viewMode}
          onSearchQueryChange={setSearchQuery}
          onSortByChange={setSortBy}
          onViewModeChange={setViewMode}
          onOpenMobileNav={handleOpenMobileNav}
        />

        <main
          aria-busy={isMutationPending}
          className="flex-1 overflow-y-auto px-4 py-6 lg:px-8"
        >
          {shouldShowQuickStartTemplates ? (
            <QuickStartTemplates
              disabled={!canCreateBoard || isMutationPending}
              onSelect={openCreateBoardDialog}
            />
          ) : null}

          <div className="mb-4 flex items-center gap-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {activeSectionLabel}
            </h2>
            <span className="border border-border bg-card px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
              {visibleBoards.length}
            </span>
          </div>

          {visibleBoards.length === 0 ? (
            <BoardEmptyState
              section={activeSection}
              canCreate={canCreateBoard}
              onCreate={() => openCreateBoardDialog()}
            />
          ) : viewMode === "grid" ? (
            <BoardGrid
              boards={visibleBoards}
              isBusy={isMutationPending}
              actions={boardMutationHandlers}
            />
          ) : (
            <BoardTable
              boards={visibleBoards}
              isBusy={isMutationPending}
              actions={boardMutationHandlers}
            />
          )}
        </main>
      </div>

      {createBoardDraft ? (
        <CreateBoardDialog
          initialTheme={createBoardDraft.theme}
          initialPreset={createBoardDraft.preset}
          isPending={isMutationPending}
          onClose={closeCreateBoardDialog}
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
