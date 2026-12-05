import type { Metadata } from "next";

import { requireWorkspaceContext } from "@/auth/lib/server-session";
import { BoneyardSuspense } from "@/components/boneyard";
import { getOrganizationBoards } from "@/features/boards/lib/boards-server";
import { OrganizationWorkspace } from "@/organization/components/organization-workspace";

export const metadata: Metadata = {
  title: "Workspace boards",
  description:
    "Switch organizations and manage boards inside your SketchBoard workspace.",
};

async function OrganizationContent() {
  const { session, workspace } = await requireWorkspaceContext("/organization");

  const initialBoards = await getOrganizationBoards(
    session.user.id,
    workspace.activeOrganization?.id,
  );

  return (
    <OrganizationWorkspace
      user={{
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image ?? null,
      }}
      workspace={workspace}
      initialBoards={initialBoards}
    />
  );
}

export default function OrganizationPage() {
  return (
    <BoneyardSuspense name="organization-workspace" select="viewport">
      <OrganizationContent />
    </BoneyardSuspense>
  );
}
