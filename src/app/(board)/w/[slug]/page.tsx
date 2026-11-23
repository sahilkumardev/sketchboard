import type { Metadata } from "next"

import { Whiteboard } from "@/components/whiteboard"
import { WorkspacePanel } from "@/components/workspace-panel"
import {
  LockedWorkspace,
  WorkspaceUnavailable,
} from "@/components/workspace-state"
import { getWorkspaceAccess, listUserWorkspaces } from "@/lib/workspace-access"
import { workspaceSceneId } from "@/schemas/workspace-schema"

// Workspaces are private: keep them out of search engines.
export const metadata: Metadata = {
  title: "Workspace | Sketchspace",
  robots: { index: false, follow: false },
}

export default async function WorkspacePage({
  params,
}: PageProps<"/w/[slug]">) {
  const { slug } = await params

  const [access, workspaces] = await Promise.all([
    getWorkspaceAccess(slug),
    listUserWorkspaces(),
  ])

  // Signed out: only the locked screen is rendered. No workspace data is
  // read, so there is nothing to leak, whether or not the workspace exists.
  if (access.status === "signed-out") {
    return <LockedWorkspace slug={slug} />
  }

  if (access.status === "unavailable") {
    return (
      <>
        <WorkspaceUnavailable />
        <WorkspacePanel
          signedIn
          workspaces={workspaces ?? []}
          currentSlug={slug}
        />
      </>
    )
  }

  return (
    <>
      <Whiteboard
        sceneId={workspaceSceneId(access.workspace.id)}
        workspaceSlug={access.workspace.slug}
      />
      <WorkspacePanel
        signedIn
        workspaces={workspaces ?? []}
        currentSlug={access.workspace.slug}
      />
    </>
  )
}
