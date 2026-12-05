import type { Metadata } from "next";

import { HomeCanvasShell } from "@/boards/components/home-canvas-shell";

export const metadata: Metadata = {
  description:
    "Open an infinite Excalidraw canvas on SketchBoard for diagrams, architecture, and rough ideas.",
};

export default function Home() {
  return (
    <main className="relative h-dvh w-full overflow-hidden bg-background">
      <h1 className="sr-only">SketchBoard canvas</h1>
      <HomeCanvasShell />
    </main>
  );
}
