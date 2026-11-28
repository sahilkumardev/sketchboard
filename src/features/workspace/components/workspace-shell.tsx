"use client"

import { useEffect } from "react"

import { WorkspaceBoardCollection } from "@/features/workspace/components/board-views"
import { CreateBoardPromptDialog } from "@/features/workspace/components/create-board-prompt-dialog"
import { WorkspaceSidebar } from "@/features/workspace/components/workspace-sidebar"
import {
  useIsWorkspaceMutationPending,
  useWorkspaceUIStore,
  WorkspaceProvider,
} from "@/features/workspace/context/workspace-provider"
import type { WorkspaceDashboardData } from "@/features/workspace/lib/types"

const TOAST_DISMISS_DELAY_MS = 2400

function WorkspaceMainContent() {
  const isMutationPending = useIsWorkspaceMutationPending()

  return (
    <main
      aria-busy={isMutationPending}
      className="flex-1 overflow-y-auto px-4 py-5 lg:px-8 lg:py-6"
    >
      <WorkspaceBoardCollection />
    </main>
  )
}

function WorkspaceToastBanner() {
  const toastNotification = useWorkspaceUIStore(
    (state) => state.toastNotification
  )
  const clearToast = useWorkspaceUIStore((state) => state.clearToast)

  useEffect(() => {
    if (!toastNotification) {
      return
    }

    const timer = setTimeout(clearToast, TOAST_DISMISS_DELAY_MS)
    return () => clearTimeout(timer)
  }, [toastNotification, clearToast])

  if (!toastNotification) {
    return null
  }

  return (
    <output className="fixed bottom-5 right-5 z-50 flex items-center gap-2 border border-foreground bg-foreground px-3.5 py-2.5 text-xs font-medium text-background shadow-lg">
      <span className="size-1.5 bg-primary" />
      {toastNotification.message}
    </output>
  )
}

export function WorkspaceShell({ data }: { data: WorkspaceDashboardData }) {
  return (
    <WorkspaceProvider data={data}>
      <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
        <WorkspaceSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <WorkspaceMainContent />
        </div>
        <CreateBoardPromptDialog />
        <WorkspaceToastBanner />
      </div>
    </WorkspaceProvider>
  )
}
