"use client";

import { PlusSignIcon } from "@hugeicons/core-free-icons";
import Link from "next/link";

import { BoardSearchTrigger } from "@/boards/components/board-search-command";
import { type BoardItem, buildBoardHref } from "@/boards/lib/board-types";
import { BoneyardSkeleton } from "@/components/boneyard";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

interface BoardsSidebarActionsProps {
  hasActiveOrganization: boolean;
  onOpenSearch: () => void;
  onCreateBoard: () => void;
}

export function BoardsSidebarActions({
  hasActiveOrganization,
  onOpenSearch,
  onCreateBoard,
}: BoardsSidebarActionsProps) {
  const { setOpenMobile } = useSidebar();

  return (
    <div className="space-y-2">
      <BoardSearchTrigger
        disabled={!hasActiveOrganization}
        onOpen={() => {
          setOpenMobile(false);
          onOpenSearch();
        }}
      />
      <Button
        type="button"
        variant="default"
        size="sm"
        disabled={!hasActiveOrganization}
        focusableWhenDisabled
        onClick={() => {
          setOpenMobile(false);
          onCreateBoard();
        }}
        className="h-9 min-h-9 w-full justify-start gap-2 rounded-xl px-3"
      >
        <Icon icon={PlusSignIcon} size={16} strokeWidth={2} />
        <span>New board</span>
      </Button>
    </div>
  );
}

interface BoardsSidebarNavProps {
  hasActiveOrganization: boolean;
  isSyncingBoards: boolean;
  activeBoards: readonly BoardItem[];
  trashedBoards: readonly BoardItem[];
  selectedBoardId: string | null;
  onSelectBoard: (board: BoardItem) => void;
  onSelectTrashedBoard: (board: BoardItem) => void;
}

export function BoardsSidebarNav({
  hasActiveOrganization,
  isSyncingBoards,
  activeBoards,
  trashedBoards,
  selectedBoardId,
  onSelectBoard,
  onSelectTrashedBoard,
}: BoardsSidebarNavProps) {
  const { setOpenMobile } = useSidebar();

  return (
    <>
      <SidebarGroup>
        <div className="flex items-center justify-between gap-2">
          <SidebarGroupLabel>Boards</SidebarGroupLabel>
          <span className="px-2.5 font-mono text-xs tabular-nums text-muted-foreground">
            {activeBoards.length}
          </span>
        </div>

        <SidebarGroupContent>
          <BoneyardSkeleton
            name="workspace-sidebar-boards"
            loading={isSyncingBoards}
            select="viewport"
          >
            {activeBoards.length > 0 ? (
              <SidebarMenu>
                {activeBoards.map((board, idx) => (
                  <SidebarMenuItem key={board.id}>
                    <SidebarMenuButton
                      isActive={board.id === selectedBoardId}
                      render={<Link href={buildBoardHref(board.id)} />}
                      onClick={() => {
                        setOpenMobile(false);
                        onSelectBoard(board);
                      }}
                    >
                      {idx + 1}.<span>{board.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            ) : (
              <p className="px-2.5 py-2 text-xs leading-relaxed text-pretty text-muted-foreground">
                {hasActiveOrganization
                  ? "No boards yet."
                  : "Select an organization to view boards."}
              </p>
            )}
          </BoneyardSkeleton>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup>
        <div className="flex items-center justify-between gap-2">
          <SidebarGroupLabel>Trash</SidebarGroupLabel>
          <span className="px-2.5 font-mono text-xs tabular-nums text-muted-foreground">
            {trashedBoards.length}
          </span>
        </div>

        <SidebarGroupContent>
          <BoneyardSkeleton
            name="workspace-sidebar-trash"
            loading={isSyncingBoards}
            select="viewport"
          >
            {trashedBoards.length > 0 ? (
              <SidebarMenu>
                {trashedBoards.map((board, idx) => (
                  <SidebarMenuItem key={board.id}>
                    <SidebarMenuButton
                      onClick={() => {
                        setOpenMobile(false);
                        onSelectTrashedBoard(board);
                      }}
                      className="text-muted-foreground hover:text-sidebar-foreground"
                    >
                      {idx + 1}.
                      <span className="line-through decoration-border-strong">
                        {board.title}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            ) : (
              <p className="px-2.5 py-2 text-xs leading-relaxed text-pretty text-muted-foreground">
                {hasActiveOrganization
                  ? "Trash is empty."
                  : "Trashed boards appear here."}
              </p>
            )}
          </BoneyardSkeleton>
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  );
}
