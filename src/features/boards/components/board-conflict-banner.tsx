"use client";

import { Alert02Icon, RefreshIcon } from "@hugeicons/core-free-icons";
import { useStore } from "zustand";

import type { BoardEditorStore } from "@/boards/store/board-editor-store";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

interface BoardConflictBannerProps {
  editorStore: BoardEditorStore;
  onKeepLocalDraft: () => void;
  onLoadCloudVersion: () => void;
}

export function BoardConflictBanner({
  editorStore,
  onKeepLocalDraft,
  onLoadCloudVersion,
}: BoardConflictBannerProps) {
  const conflictSnapshot = useStore(
    editorStore,
    (state) => state.conflictSnapshot,
  );

  if (!conflictSnapshot) {
    return null;
  }

  return (
    <div
      role="alert"
      className="absolute left-1/2 top-3 z-40 flex w-[calc(100%-6rem)] max-w-xl -translate-x-1/2 flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/40 bg-card px-4 py-2.5 text-xs text-foreground shadow-lg"
    >
      <div className="flex items-center gap-2">
        <Icon
          icon={Alert02Icon}
          size={15}
          strokeWidth={1.75}
          className="shrink-0 text-accent"
        />
        <span>
          A newer cloud version (v{conflictSnapshot.version}) exists from
          another device. Choose which version to keep.
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="min-h-8 rounded-lg px-2.5 py-1 text-[11px]"
          onClick={onLoadCloudVersion}
        >
          <Icon icon={RefreshIcon} size={13} strokeWidth={1.75} />
          <span>Load cloud version</span>
        </Button>
        <Button
          type="button"
          variant="accent"
          size="sm"
          className="min-h-8 rounded-lg px-2.5 py-1 text-[11px]"
          onClick={onKeepLocalDraft}
        >
          Keep my local changes
        </Button>
      </div>
    </div>
  );
}
