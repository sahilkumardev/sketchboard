"use client"

import dynamic from "next/dynamic"

import type { AuthorizedWorkspaceBoard } from "@/features/workspace/lib/types"

function BoardEditorLoadingFallback() {
  return (
    <main className="flex h-dvh w-full items-center justify-center bg-paper text-foreground">
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Loading sketchboard...
      </span>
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
