"use client";

import { useRouter } from "next/navigation";
import * as React from "react";

import { touchBoardAccessAction } from "@/boards/lib/board-actions";
import {
  type BoardItem,
  type BoardSortOption,
  buildBoardHref,
  type OrganizationBoardsData,
  sortBoards,
} from "@/boards/lib/board-types";
import type { SketchPreset } from "@/generated/client";

interface UseBoardsStateOptions {
  initialBoards: OrganizationBoardsData;
  activeOrganizationId: string | null;
}

export function useBoardsState({
  initialBoards,
  activeOrganizationId,
}: UseBoardsStateOptions) {
  const router = useRouter();
  const [boardsState, setBoardsState] =
    React.useState<OrganizationBoardsData>(initialBoards);
  const [sortBy, setSortBy] = React.useState<BoardSortOption>("recent");
  const [selectedBoardId, setSelectedBoardId] = React.useState<string | null>(
    null,
  );
  const [createDialogOpen, setCreateDialogOpen] = React.useState(false);
  const [createPreset, setCreatePreset] = React.useState<SketchPreset>("BLANK");
  const [searchDialogOpen, setSearchDialogOpen] = React.useState(false);
  const [inspectedBoard, setInspectedBoard] = React.useState<{
    board: BoardItem;
    focusRename: boolean;
  } | null>(null);
  const [inspectedTrashedBoard, setInspectedTrashedBoard] =
    React.useState<BoardItem | null>(null);
  const [statusMessage, setStatusMessage] = React.useState("");
  const [actionError, setActionError] = React.useState<string | null>(null);
  const [, startTouchTransition] = React.useTransition();

  React.useEffect(() => {
    setBoardsState(initialBoards);
  }, [initialBoards]);

  const previousOrgIdRef = React.useRef<string | null>(activeOrganizationId);

  React.useEffect(() => {
    if (previousOrgIdRef.current !== activeOrganizationId) {
      previousOrgIdRef.current = activeOrganizationId;
      setSelectedBoardId(null);
      setInspectedBoard(null);
      setInspectedTrashedBoard(null);
      setCreateDialogOpen(false);
      setSearchDialogOpen(false);
      setActionError(null);
    }
  }, [activeOrganizationId]);

  const isSyncingBoards =
    activeOrganizationId !== null &&
    boardsState.organizationId !== activeOrganizationId;

  const sortedActiveBoards = React.useMemo(
    () => sortBoards(boardsState.activeBoards, sortBy),
    [boardsState.activeBoards, sortBy],
  );

  function patchActiveBoard(updated: BoardItem) {
    setBoardsState((previous) => {
      if (previous.organizationId !== updated.organizationId) {
        return previous;
      }

      const exists = previous.activeBoards.some(
        (item) => item.id === updated.id,
      );
      const nextActive = exists
        ? previous.activeBoards.map((item) =>
            item.id === updated.id ? updated : item,
          )
        : [updated, ...previous.activeBoards];

      return {
        ...previous,
        activeBoards: nextActive,
        trashedBoards: previous.trashedBoards.filter(
          (item) => item.id !== updated.id,
        ),
      };
    });
  }

  function patchTrashedBoard(updated: BoardItem) {
    setBoardsState((previous) => {
      if (previous.organizationId !== updated.organizationId) {
        return previous;
      }

      const exists = previous.trashedBoards.some(
        (item) => item.id === updated.id,
      );
      const nextTrashed = exists
        ? previous.trashedBoards.map((item) =>
            item.id === updated.id ? updated : item,
          )
        : [updated, ...previous.trashedBoards];

      return {
        ...previous,
        activeBoards: previous.activeBoards.filter(
          (item) => item.id !== updated.id,
        ),
        trashedBoards: nextTrashed,
      };
    });
  }

  function removeBoardFromState(boardId: string) {
    setBoardsState((previous) => ({
      ...previous,
      activeBoards: previous.activeBoards.filter((item) => item.id !== boardId),
      trashedBoards: previous.trashedBoards.filter(
        (item) => item.id !== boardId,
      ),
    }));
  }

  function openCreateDialogWithPreset(preset: SketchPreset = "BLANK") {
    setCreatePreset(preset);
    setCreateDialogOpen(true);
  }

  function inspectBoard(board: BoardItem, focusRename = false) {
    setActionError(null);
    setSelectedBoardId(board.id);
    setInspectedBoard({ board, focusRename });
  }

  function openBoard(board: BoardItem, focusRename = false) {
    setActionError(null);
    setSelectedBoardId(board.id);

    if (focusRename) {
      setInspectedBoard({ board, focusRename: true });
      return;
    }

    const optimisticBoard: BoardItem = {
      ...board,
      lastAccessedAt: new Date().toISOString(),
    };

    patchActiveBoard(optimisticBoard);
    setStatusMessage(`Opening "${board.title}"…`);
    router.push(buildBoardHref(board.id));

    startTouchTransition(async () => {
      const result = await touchBoardAccessAction({ boardId: board.id });
      if (!result.ok) {
        setActionError(result.error);
        return;
      }

      if (result.board) {
        patchActiveBoard(result.board);
      }
    });
  }

  return {
    boardsState,
    sortedActiveBoards,
    trashedBoards: boardsState.trashedBoards,
    isSyncingBoards,
    sortBy,
    setSortBy,
    selectedBoardId,
    setSelectedBoardId,
    createDialogOpen,
    setCreateDialogOpen,
    createPreset,
    openCreateDialogWithPreset,
    searchDialogOpen,
    setSearchDialogOpen,
    inspectedBoard,
    setInspectedBoard,
    inspectedTrashedBoard,
    setInspectedTrashedBoard,
    statusMessage,
    setStatusMessage,
    actionError,
    setActionError,
    inspectBoard,
    openBoard,
    patchActiveBoard,
    patchTrashedBoard,
    removeBoardFromState,
  };
}
