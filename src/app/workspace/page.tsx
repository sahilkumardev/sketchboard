import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { WorkspaceShell } from "@/features/workspace/components/workspace-shell";
import { getWorkspaceDashboardData } from "@/features/workspace/lib/queries";

export default async function WorkspacePage() {
  const data = await getWorkspaceDashboardData();

  return (
    <MaxWidthWrapper>
      <WorkspaceShell data={data} />
    </MaxWidthWrapper>
  );
}
