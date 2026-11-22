"use client";

import dynamic from "next/dynamic";

const WhiteboardCanvas = dynamic(
  () => import("@/components/whiteboard/canvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
        Loading canvas...
      </div>
    ),
  },
);

export function Whiteboard() {
  return <WhiteboardCanvas />;
}
