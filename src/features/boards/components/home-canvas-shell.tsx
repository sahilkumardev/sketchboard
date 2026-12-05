"use client";

import dynamic from "next/dynamic";

import { SplitLoadingMark } from "@/components/ui/status";

const ExcalidrawCanvas = dynamic(
  () =>
    import("@/boards/components/excalidraw-canvas").then(
      (mod) => mod.ExcalidrawCanvas,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-dvh w-full flex-col items-center justify-center gap-4 bg-background text-foreground">
        <progress aria-label="Loading canvas" className="sr-only" />
        <SplitLoadingMark className="size-14 sm:size-16" />
        <p className="font-mono text-xs text-muted-foreground">
          Preparing canvas…
        </p>
      </div>
    ),
  },
);

export function HomeCanvasShell() {
  return <ExcalidrawCanvas />;
}
