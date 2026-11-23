import { Whiteboard } from "@/components/whiteboard"
import { WorkspacePanel } from "@/components/workspace-panel"
import { listUserWorkspaces } from "@/lib/workspace-access"

// The default canvas for everyone. Its drawing lives only on this device.
// Workspaces live under /w/<name> and require sign-in.
export default async function BoardPage() {
  const workspaces = await listUserWorkspaces()

  return (
    <>
      <Whiteboard />
      <WorkspacePanel
        signedIn={workspaces !== null}
        workspaces={workspaces ?? []}
        currentSlug={null}
      />
    </>
  )
}
