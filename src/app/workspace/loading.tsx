const BOARD_SKELETON_CARD_IDS = [
  "board-skeleton-1",
  "board-skeleton-2",
  "board-skeleton-3",
  "board-skeleton-4",
  "board-skeleton-5",
  "board-skeleton-6",
] as const;

export default function WorkspaceDashboardLoading() {
  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background">
      <div className="hidden w-64 shrink-0 border-r border-border bg-sidebar lg:block" />
      <div className="flex flex-1 flex-col">
        <div className="h-14 border-b border-border bg-card" />
        <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:p-8 xl:grid-cols-3">
          {BOARD_SKELETON_CARD_IDS.map((skeletonId) => (
            <div
              key={skeletonId}
              className="h-56 animate-pulse border border-border bg-card"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
