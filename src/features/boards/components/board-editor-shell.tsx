"use client";

import dynamic from "next/dynamic";

import type { BoardEditorData } from "@/boards/lib/board-types";
import { SplitLoadingMark } from "@/components/ui/status";

function BoardEditorLoadingFallback() {
  return (
    <main className="flex h-dvh w-full flex-col items-center justify-center gap-4 bg-background text-foreground">
      <progress aria-label="Loading board" className="sr-only" />
      <SplitLoadingMark className="size-14 sm:size-16" />
      <p className="font-mono text-xs text-muted-foreground">
        Preparing board…
      </p>
    </main>
  );
}

const DynamicBoardEditorClient = dynamic(
  () => import("@/boards/components/board-editor-client"),
  {
    ssr: false,
    loading: () => <BoardEditorLoadingFallback />,
  },
);

export function BoardEditorShell({ board }: { board: BoardEditorData }) {
  return <DynamicBoardEditorClient board={board} />;
}
