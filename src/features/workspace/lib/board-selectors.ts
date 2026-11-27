import { RECENT_BOARDS_LIMIT } from "@/features/workspace/lib/constants";
import type {
  NavSection,
  SortOption,
  WorkspaceBoardItem,
} from "@/features/workspace/lib/types";

const NAME_COLLATOR = new Intl.Collator();

export function countBoards(
  boards: readonly WorkspaceBoardItem[],
): Partial<Record<NavSection, number>> {
  let active = 0;
  for (const board of boards) {
    if (board.deletedAt === null) active++;
  }

  return {
    all: active,
    recent: Math.min(RECENT_BOARDS_LIMIT, active),
    trash: boards.length - active,
  };
}

interface SelectBoardsOptions {
  section: NavSection;
  query: string;
  sortBy: SortOption;
}

export function selectBoards(
  boards: readonly WorkspaceBoardItem[],
  { section, query, sortBy }: SelectBoardsOptions,
): WorkspaceBoardItem[] {
  if (section === "shared" || section === "starred") return [];

  const wantsTrashed = section === "trash";
  const needle = query.trim().toLowerCase();

  let visible = boards.filter(
    (board) =>
      (board.deletedAt !== null) === wantsTrashed &&
      (needle === "" || board.name.toLowerCase().includes(needle)),
  );

  if (section === "recent" && needle === "") {
    visible = visible.slice(0, RECENT_BOARDS_LIMIT);
  }

  if (sortBy === "name") {
    visible = visible.toSorted((a, b) => NAME_COLLATOR.compare(a.name, b.name));
  }

  return visible;
}
