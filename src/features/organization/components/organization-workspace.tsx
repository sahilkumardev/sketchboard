"use client";

import { Building02Icon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { cn } from "cn";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type * as React from "react";

import type { ClientOrganization } from "@/auth/lib/auth-client";
import {
  BoardDetailDialog,
  CreateBoardDialog,
  TrashedBoardDialog,
} from "@/boards/components/board-dialogs";
import { BoardSearchDialog } from "@/boards/components/board-search-command";
import { BoardsOverview } from "@/boards/components/boards-overview";
import {
  BoardsSidebarActions,
  BoardsSidebarNav,
} from "@/boards/components/boards-sidebar-nav";
import { useBoardsState } from "@/boards/hooks/use-boards-state";
import {
  buildBoardHref,
  type OrganizationBoardsData,
} from "@/boards/lib/board-types";
import { InlineAlert } from "@/components/ui/alert";
import { EntityAvatar } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Spinner } from "@/components/ui/spinner";
import { OrganizationSidebar } from "@/organization/components/organization-sidebar";
import {
  useActiveOrganization,
  useOrganizations,
} from "@/organization/hooks/use-organizations";
import { useSwitchOrganization } from "@/organization/hooks/use-switch-organization";
import type {
  OrganizationMemberUser,
  OrganizationWorkspace as OrganizationWorkspaceData,
} from "@/organization/lib/organization-cache";

interface OrganizationWorkspaceProps {
  user: OrganizationMemberUser;
  workspace: OrganizationWorkspaceData;
  initialBoards: OrganizationBoardsData;
}

export function OrganizationWorkspace({
  user,
  workspace,
  initialBoards,
}: OrganizationWorkspaceProps) {
  const router = useRouter();
  const { data: organizations = [] } = useOrganizations(
    workspace.organizations,
  );
  const { data: activeOrganization } = useActiveOrganization(
    workspace.activeOrganization,
  );
  const {
    mutate: switchOrganization,
    isSwitching,
    switchingOrganizationId,
    error: switchError,
    reset: resetSwitchError,
  } = useSwitchOrganization();

  const activeOrganizationId = activeOrganization?.id ?? null;
  const boards = useBoardsState({
    initialBoards,
    activeOrganizationId,
  });

  function handleQuickSelectOrganization(org: ClientOrganization) {
    if (isSwitching || org.id === activeOrganizationId) {
      return;
    }

    resetSwitchError();
    boards.setStatusMessage(`Switching to ${org.name}…`);

    switchOrganization(org.id, {
      onSuccess: () => {
        boards.setStatusMessage(`Active organization set to ${org.name}.`);
      },
      onError: () => {
        boards.setStatusMessage("");
      },
    });
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "17.5rem",
        } as React.CSSProperties
      }
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:inset-s-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-2 focus:outline-offset-2 focus:outline-foreground"
      >
        Skip to content
      </a>

      <OrganizationSidebar
        user={user}
        workspace={workspace}
        headerActions={
          <BoardsSidebarActions
            hasActiveOrganization={Boolean(activeOrganization)}
            onOpenSearch={() => boards.setSearchDialogOpen(true)}
            onCreateBoard={() => boards.openCreateDialogWithPreset("BLANK")}
          />
        }
      >
        <BoardsSidebarNav
          hasActiveOrganization={Boolean(activeOrganization)}
          isSyncingBoards={boards.isSyncingBoards}
          activeBoards={boards.sortedActiveBoards}
          trashedBoards={boards.trashedBoards}
          selectedBoardId={boards.selectedBoardId}
          onSelectBoard={(board) => boards.openBoard(board, false)}
          onSelectTrashedBoard={(board) =>
            boards.setInspectedTrashedBoard(board)
          }
        />
      </OrganizationSidebar>

      <SidebarInset id="main-content">
        <div className="flex items-center gap-2 border-b border-border px-4 py-2 md:hidden">
          <SidebarTrigger className="-ms-1 shrink-0" />
          <p className="truncate text-sm font-medium text-foreground">
            {activeOrganization?.name ?? "Workspace"}
          </p>
        </div>

        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-6 sm:px-8 sm:py-8">
          <output className="sr-only">{boards.statusMessage}</output>

          <InlineAlert
            message={boards.actionError ?? switchError?.message ?? null}
          />

          {activeOrganization ? (
            <BoardsOverview
              organizationName={activeOrganization.name}
              isSyncingBoards={boards.isSyncingBoards}
              allBoards={boards.sortedActiveBoards}
              selectedBoardId={boards.selectedBoardId}
              sortBy={boards.sortBy}
              onSortChange={boards.setSortBy}
              onOpenBoard={boards.openBoard}
              onInspectBoard={boards.inspectBoard}
              onCreateBoard={(preset = "BLANK") =>
                boards.openCreateDialogWithPreset(preset)
              }
            />
          ) : organizations.length > 0 ? (
            <div className="space-y-4">
              <h1 className="text-balance text-xl font-semibold tracking-tight text-foreground">
                Select an organization
              </h1>
              <ul className="space-y-2.5">
                {organizations.map((org) => {
                  const isRowSwitching =
                    isSwitching && switchingOrganizationId === org.id;

                  return (
                    <li key={org.id}>
                      <button
                        type="button"
                        disabled={isSwitching}
                        onClick={() => handleQuickSelectOrganization(org)}
                        className={cn(
                          "flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl border border-border bg-card px-4 py-2.5 text-start",
                          "[-webkit-tap-highlight-color:transparent]",
                          "transition-[color,background-color,border-color,scale] duration-150 ease-out",
                          "motion-safe:not-disabled:active:scale-[0.98] hover:border-border-strong hover:bg-paper",
                          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
                          "disabled:cursor-not-allowed disabled:opacity-60",
                        )}
                      >
                        <EntityAvatar
                          src={org.logo}
                          name={org.name}
                          fallbackIcon={Building02Icon}
                          shape="square"
                          size="sm"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-foreground">
                            {org.name}
                          </span>
                          <span className="block truncate font-mono text-xs text-muted-foreground">
                            <bdi>@{org.slug}</bdi>
                          </span>
                        </span>
                        {isRowSwitching ? (
                          <Spinner className="text-foreground" />
                        ) : (
                          <span className="rounded-lg border border-border bg-paper px-2.5 py-1 text-xs font-medium text-muted-foreground">
                            Open
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1">
                <h1 className="text-balance text-xl font-semibold tracking-tight text-foreground">
                  No organizations yet
                </h1>
                <p className="max-w-[50ch] text-pretty text-sm text-muted-foreground">
                  Create your first organization to unlock SketchBoard
                  workspaces and boards.
                </p>
              </div>
              <Link
                href="/create-organization"
                className={buttonVariants({
                  variant: "accent",
                  size: "default",
                })}
              >
                <Icon icon={PlusSignIcon} size={18} strokeWidth={2} />
                <span>Create organization</span>
              </Link>
            </div>
          )}
        </div>
      </SidebarInset>

      <BoardSearchDialog
        open={boards.searchDialogOpen}
        onOpenChange={boards.setSearchDialogOpen}
        boards={boards.sortedActiveBoards}
        hasActiveOrganization={Boolean(activeOrganization)}
        onSelectBoard={(board) => boards.openBoard(board, false)}
        onCreateBoard={() => boards.openCreateDialogWithPreset("BLANK")}
      />

      {activeOrganization ? (
        <CreateBoardDialog
          open={boards.createDialogOpen}
          onOpenChange={boards.setCreateDialogOpen}
          organizationId={activeOrganization.id}
          organizationName={activeOrganization.name}
          initialPreset={boards.createPreset}
          onCreated={(board, message) => {
            boards.patchActiveBoard(board);
            boards.setSelectedBoardId(board.id);
            boards.setStatusMessage(message);
            router.push(buildBoardHref(board.id));
          }}
        />
      ) : null}

      <BoardDetailDialog
        board={boards.inspectedBoard?.board ?? null}
        focusRename={boards.inspectedBoard?.focusRename ?? false}
        organizationName={activeOrganization?.name ?? "Organization"}
        onOpenChange={(open) => {
          if (!open) {
            boards.setInspectedBoard(null);
          }
        }}
        onRenamed={(updated, message) => {
          boards.patchActiveBoard(updated);
          boards.setStatusMessage(message);
        }}
        onTrashed={(trashed, message) => {
          boards.patchTrashedBoard(trashed);
          if (boards.selectedBoardId === trashed.id) {
            boards.setSelectedBoardId(null);
          }
          boards.setStatusMessage(message);
        }}
      />

      <TrashedBoardDialog
        board={boards.inspectedTrashedBoard}
        organizationName={activeOrganization?.name ?? "Organization"}
        onOpenChange={(open) => {
          if (!open) {
            boards.setInspectedTrashedBoard(null);
          }
        }}
        onRestored={(restored, message) => {
          boards.patchActiveBoard(restored);
          boards.setSelectedBoardId(restored.id);
          boards.setStatusMessage(message);
        }}
        onDeleted={(boardId, message) => {
          boards.removeBoardFromState(boardId);
          boards.setStatusMessage(message);
        }}
      />
    </SidebarProvider>
  );
}
