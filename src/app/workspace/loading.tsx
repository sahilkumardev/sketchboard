const BOARD_SKELETON_ROW_IDS = [
  "board-skeleton-row-1",
  "board-skeleton-row-2",
  "board-skeleton-row-3",
  "board-skeleton-row-4",
  "board-skeleton-row-5",
  "board-skeleton-row-6",
] as const

export default function WorkspaceDashboardLoading() {
  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background">
      <div className="hidden w-64 shrink-0 border-r border-border bg-sidebar lg:block" />
      <div className="flex-1 p-5 lg:p-8">
        <div className="mb-5 h-5 w-32 animate-pulse bg-card" />
        <div className="divide-y divide-border border border-border bg-card">
          {BOARD_SKELETON_ROW_IDS.map((skeletonId) => (
            <div key={skeletonId} className="h-16 animate-pulse bg-card" />
          ))}
        </div>
      </div>
    </div>
  )
}
