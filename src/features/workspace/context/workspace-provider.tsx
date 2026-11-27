"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useDeferredValue,
  useMemo,
  useState,
  useTransition,
} from "react";
import { useStore } from "zustand";

import { authClient } from "@/features/auth/client/auth-client";
import {
  createWorkspaceBoardAction,
  moveBoardToTrashOrRestoreAction,
  permanentlyDeleteTrashedBoardAction,
} from "@/features/workspace/actions/board-action";
import {
  countBoardsBySection,
  filterAndSortWorkspaceBoards,
} from "@/features/workspace/lib/board-selectors";
import {
  ACTIVE_BOARD_LIMIT,
  buildWorkspaceBoardHref,
} from "@/features/workspace/lib/constants";
import type {
  CreateBoardInput,
  NavSection,
  ServerActionResult,
  WorkspaceBoardSummary,
  WorkspaceDashboardData,
  WorkspaceOrganizationSummary,
  WorkspaceUserSummary,
} from "@/features/workspace/lib/types";
import {
  createWorkspaceUIStore,
  type WorkspaceUIState,
  type WorkspaceUIStore,
} from "@/features/workspace/store/workspace-ui-store";

const NETWORK_ERROR_MESSAGE = "Network error. Check your connection and retry.";

interface WorkspaceServerSnapshot {
  user: WorkspaceUserSummary;
  activeOrganization: WorkspaceOrganizationSummary;
  organizations: readonly WorkspaceOrganizationSummary[];
  boards: readonly WorkspaceBoardSummary[];
  boardCounts: Partial<Record<NavSection, number>>;
  canCreateBoard: boolean;
}

interface WorkspaceMutationActions {
  createBoard: (input: CreateBoardInput) => void;
  toggleBoardTrash: (board: WorkspaceBoardSummary) => void;
  deleteBoardPermanently: (board: WorkspaceBoardSummary) => void;
  switchOrganization: (organizationId: string) => void;
}

const WorkspaceUIStoreContext = createContext<WorkspaceUIStore | null>(null);
const WorkspaceDataContext = createContext<WorkspaceServerSnapshot | null>(
  null,
);
const WorkspaceActionsContext = createContext<WorkspaceMutationActions | null>(
  null,
);
const WorkspaceMutationPendingContext = createContext<boolean | null>(null);

function assertContextPresent<T>(value: T | null, hookName: string): T {
  if (value === null) {
    throw new Error(`${hookName} must be used within WorkspaceProvider.`);
  }
  return value;
}

export function WorkspaceProvider({
  data,
  children,
}: {
  data: WorkspaceDashboardData;
  children: ReactNode;
}) {
  const router = useRouter();
  const [uiStore] = useState(createWorkspaceUIStore);
  const [isMutationPending, startMutationTransition] = useTransition();

  const activeOrganization = useMemo(
    () =>
      data.organizations.find(
        (organization) => organization.id === data.activeOrganizationId,
      ) ?? data.organizations[0],
    [data.organizations, data.activeOrganizationId],
  );

  const serverSnapshot = useMemo<WorkspaceServerSnapshot | null>(() => {
    if (!activeOrganization) {
      return null;
    }

    const boardCounts = countBoardsBySection(data.boards);

    return {
      user: data.user,
      activeOrganization,
      organizations: data.organizations,
      boards: data.boards,
      boardCounts,
      canCreateBoard: (boardCounts.all ?? 0) < ACTIVE_BOARD_LIMIT,
    };
  }, [activeOrganization, data.boards, data.organizations, data.user]);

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
            uiStore.getState().showToast(result.error);
          }
        } catch {
          uiStore.getState().showToast(NETWORK_ERROR_MESSAGE);
        }
      });
    },
    [uiStore],
  );

  const mutationActions = useMemo<WorkspaceMutationActions>(
    () => ({
      createBoard: (input) => {
        executeServerBoardMutation(
          () => createWorkspaceBoardAction(input),
          (createdBoard) => {
            const { closeCreateBoardDialog, showToast } = uiStore.getState();
            closeCreateBoardDialog();
            showToast(`Created "${createdBoard.name}"`);
            router.push(buildWorkspaceBoardHref(createdBoard.slug));
          },
        );
      },

      toggleBoardTrash: (board) => {
        executeServerBoardMutation(
          () => moveBoardToTrashOrRestoreAction(board.id),
          ({ isTrashed }) => {
            uiStore
              .getState()
              .showToast(
                isTrashed
                  ? `Moved "${board.name}" to trash`
                  : `Restored "${board.name}"`,
              );
          },
        );
      },

      deleteBoardPermanently: (board) => {
        executeServerBoardMutation(
          () => permanentlyDeleteTrashedBoardAction(board.id),
          () => {
            uiStore.getState().showToast(`Permanently deleted "${board.name}"`);
          },
        );
      },

      switchOrganization: (organizationId) => {
        startMutationTransition(async () => {
          try {
            const { error } = await authClient.organization.setActive({
              organizationId,
            });
            if (error) {
              uiStore
                .getState()
                .showToast("Could not switch workspace. Please try again.");
              return;
            }
            router.refresh();
          } catch {
            uiStore.getState().showToast(NETWORK_ERROR_MESSAGE);
          }
        });
      },
    }),
    [executeServerBoardMutation, router, uiStore],
  );

  if (!serverSnapshot) {
    return null;
  }

  return (
    <WorkspaceUIStoreContext.Provider value={uiStore}>
      <WorkspaceDataContext.Provider value={serverSnapshot}>
        <WorkspaceActionsContext.Provider value={mutationActions}>
          <WorkspaceMutationPendingContext.Provider value={isMutationPending}>
            {children}
          </WorkspaceMutationPendingContext.Provider>
        </WorkspaceActionsContext.Provider>
      </WorkspaceDataContext.Provider>
    </WorkspaceUIStoreContext.Provider>
  );
}

export function useWorkspaceUIStore<Selected>(
  selector: (state: WorkspaceUIState) => Selected,
): Selected {
  const store = assertContextPresent(
    useContext(WorkspaceUIStoreContext),
    "useWorkspaceUIStore",
  );
  return useStore(store, selector);
}

export function useWorkspaceData(): WorkspaceServerSnapshot {
  return assertContextPresent(
    useContext(WorkspaceDataContext),
    "useWorkspaceData",
  );
}

export function useWorkspaceActions(): WorkspaceMutationActions {
  return assertContextPresent(
    useContext(WorkspaceActionsContext),
    "useWorkspaceActions",
  );
}

export function useIsWorkspaceMutationPending(): boolean {
  return assertContextPresent(
    useContext(WorkspaceMutationPendingContext),
    "useIsWorkspaceMutationPending",
  );
}

export function useFilteredWorkspaceBoards(): WorkspaceBoardSummary[] {
  const { boards } = useWorkspaceData();
  const activeSection = useWorkspaceUIStore((state) => state.activeSection);
  const searchQuery = useWorkspaceUIStore((state) => state.searchQuery);
  const sortBy = useWorkspaceUIStore((state) => state.sortBy);
  const deferredSearchQuery = useDeferredValue(searchQuery);

  return useMemo(
    () =>
      filterAndSortWorkspaceBoards(boards, {
        section: activeSection,
        searchQuery: deferredSearchQuery,
        sortBy,
      }),
    [boards, activeSection, deferredSearchQuery, sortBy],
  );
}
