"use client";

import dynamic from "next/dynamic";

import { SplitLoadingMark } from "@/components/ui/status";

export function GuestEditorLoadingFallback() {
  return (
    <main className="flex h-dvh w-full flex-col items-center justify-center gap-4 bg-background text-foreground">
      <progress aria-label="Loading canvas" className="sr-only" />
      <SplitLoadingMark className="size-14 sm:size-16" />
      <p className="font-mono text-xs text-muted-foreground">
        Preparing canvas…
      </p>
    </main>
  );
}

const DynamicGuestEditorClient = dynamic(
  () => import("@/boards/components/guest-editor-client"),
  {
    ssr: false,
    loading: () => <GuestEditorLoadingFallback />,
  },
);

export function GuestEditorShell({
  isAuthenticated,
  shouldPromptImport,
}: {
  isAuthenticated: boolean;
  shouldPromptImport: boolean;
}) {
  return (
    <DynamicGuestEditorClient
      isAuthenticated={isAuthenticated}
      shouldPromptImport={shouldPromptImport}
    />
  );
}
