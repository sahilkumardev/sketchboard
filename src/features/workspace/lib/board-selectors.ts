import { RECENT_BOARDS_LIMIT } from "@/features/workspace/lib/constants";
import type {
  NavSection,
  SortOption,
  WorkspaceBoardSummary,
} from "@/features/workspace/lib/types";

const BOARD_NAME_COLLATOR = new Intl.Collator(undefined, {
  sensitivity: "base",
});

export function countBoardsBySection(
  boards: readonly WorkspaceBoardSummary[],
): Partial<Record<NavSection, number>> {
  let activeBoardCount = 0;

  for (const board of boards) {
    if (board.deletedAt === null) {
      activeBoardCount += 1;
    }
  }

  return {
    all: activeBoardCount,
    recent: Math.min(RECENT_BOARDS_LIMIT, activeBoardCount),
    trash: boards.length - activeBoardCount,
  };
}

interface BoardFilterCriteria {
  section: NavSection;
  searchQuery: string;
  sortBy: SortOption;
}

export function filterAndSortWorkspaceBoards(
  boardsOrderedByUpdatedAt: readonly WorkspaceBoardSummary[],
  { section, searchQuery, sortBy }: BoardFilterCriteria,
): WorkspaceBoardSummary[] {
  if (section === "shared" || section === "starred") {
    return [];
  }

  const shouldShowTrashedBoards = section === "trash";
  const normalizedNeedle = searchQuery.trim().toLowerCase();

  let matchingBoards = boardsOrderedByUpdatedAt.filter((board) => {
    const isTrashed = board.deletedAt !== null;
    if (isTrashed !== shouldShowTrashedBoards) {
      return false;
    }
    return (
      normalizedNeedle === "" ||
      board.name.toLowerCase().includes(normalizedNeedle)
    );
  });

  if (section === "recent" && normalizedNeedle === "") {
    matchingBoards = matchingBoards.slice(0, RECENT_BOARDS_LIMIT);
  }

  if (sortBy === "name") {
    return matchingBoards.toSorted((leftBoard, rightBoard) =>
      BOARD_NAME_COLLATOR.compare(leftBoard.name, rightBoard.name),
    );
  }

  return matchingBoards;
}
