"use client"

import dynamic from "next/dynamic"

import type { AuthorizedWorkspaceBoard } from "@/features/workspace/lib/types"

function BoardEditorLoadingFallback() {
  return (
    <main className="flex h-dvh w-full flex-col bg-background text-foreground">
      <div className="h-12 shrink-0 border-b border-border bg-card" />
      <div className="flex flex-1 items-center justify-center bg-paper">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Loading sketchboard...
        </span>
      </div>
    </main>
  )
}

const DynamicBoardEditorClient = dynamic(
  () => import("@/features/canvas/components/board-editor-client"),
  {
    ssr: false,
    loading: () => <BoardEditorLoadingFallback />,
  }
)

export function BoardEditorShell({
  board,
}: {
  board: AuthorizedWorkspaceBoard
}) {
  return <DynamicBoardEditorClient board={board} />
}
