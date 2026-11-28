"use client"

import dynamic from "next/dynamic"

function GuestEditorLoadingFallback() {
  return (
    <main className="flex h-dvh w-full items-center justify-center bg-paper text-foreground">
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Loading sketchboard...
      </span>
    </main>
  )
}

const DynamicGuestEditorClient = dynamic(
  () => import("@/features/canvas/components/guest-editor-client"),
  {
    ssr: false,
    loading: () => <GuestEditorLoadingFallback />,
  }
)

export function GuestEditorShell({
  isAuthenticated,
  shouldPromptImport,
}: {
  isAuthenticated: boolean
  shouldPromptImport: boolean
}) {
  return (
    <DynamicGuestEditorClient
      isAuthenticated={isAuthenticated}
      shouldPromptImport={shouldPromptImport}
    />
  )
}
