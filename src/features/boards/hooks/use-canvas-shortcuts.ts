"use client";

import { useEffect } from "react";

import type { BoardMode, CanvasSurface } from "@/boards/lib/board-types";

const BOARD_MODE_CYCLE: readonly BoardMode[] = ["LIGHT", "DARK", "GREEN"];
const CANVAS_SURFACE_CYCLE: readonly CanvasSurface[] = ["DOT", "GRID", "PLAIN"];

function isEditableKeyboardTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return (
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT" ||
    target.isContentEditable ||
    target.closest('[role="textbox"]') !== null
  );
}

function getNextCycleValue<T>(values: readonly T[], current: T): T {
  const currentIndex = values.indexOf(current);
  const nextIndex =
    currentIndex === -1 ? 0 : (currentIndex + 1) % values.length;
  return values[nextIndex] ?? current;
}

export function useCanvasShortcuts(params: {
  boardMode: BoardMode;
  canvasTheme: CanvasSurface;
  onChangeBoardMode: (nextMode: BoardMode) => void;
  onChangeCanvasTheme: (nextSurface: CanvasSurface) => void;
}) {
  const { boardMode, canvasTheme, onChangeBoardMode, onChangeCanvasTheme } =
    params;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (!event.altKey || !event.shiftKey || event.ctrlKey || event.metaKey) {
        return;
      }
      if (isEditableKeyboardTarget(event.target)) {
        return;
      }

      const key = event.key.toLowerCase();

      if (key === "t") {
        event.preventDefault();
        onChangeBoardMode(getNextCycleValue(BOARD_MODE_CYCLE, boardMode));
        return;
      }

      if (key === "g") {
        event.preventDefault();
        onChangeCanvasTheme(
          getNextCycleValue(CANVAS_SURFACE_CYCLE, canvasTheme),
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [boardMode, canvasTheme, onChangeBoardMode, onChangeCanvasTheme]);
}
