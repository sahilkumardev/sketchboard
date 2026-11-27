import Link from "next/link";

import {
  KEYBOARD_FOCUS_OUTLINE,
  WORKSPACE_ROOT_PATH,
} from "@/features/workspace/lib/constants";
import { getAuthorizedWorkspaceBoardBySlug } from "@/features/workspace/lib/queries";
import { cn } from "@/lib/utils";

interface WorkspaceBoardPageProps {
  params: Promise<{ slug: string }>;
}

export default async function WorkspaceBoardPage({
  params,
}: WorkspaceBoardPageProps) {
  const { slug } = await params;
  const board = await getAuthorizedWorkspaceBoardBySlug(slug);

  if (board.deletedAt !== null) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-background p-6">
        <div className="w-full max-w-md border border-border bg-card p-6 text-center">
          <h1 className="text-base font-semibold tracking-tight">
            This board is in Trash
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            Restore &ldquo;{board.name}&rdquo; from your workspace trash before
            editing its canvas.
          </p>
          <Link
            href={WORKSPACE_ROOT_PATH}
            className={cn(
              "mt-5 inline-flex items-center justify-center bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:opacity-90",
              KEYBOARD_FOCUS_OUTLINE,
            )}
          >
            Back to Workspace
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex h-dvh w-full flex-col overflow-hidden bg-background text-foreground">
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-card px-4">
        <div className="flex min-w-0 items-center gap-2 text-xs">
          <Link
            href={WORKSPACE_ROOT_PATH}
            className={cn(
              "text-muted-foreground transition-colors hover:text-foreground",
              KEYBOARD_FOCUS_OUTLINE,
            )}
          >
            {board.organizationName}
          </Link>
          <span className="opacity-40">/</span>
          <h1 className="truncate font-semibold text-foreground">
            {board.name}
          </h1>
        </div>
        <span className="border border-border bg-paper px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          {board.canvasTheme}
        </span>
      </header>

      <section
        aria-label="Sketchboard canvas stage"
        className="flex flex-1 items-center justify-center bg-paper"
      >
        <p className="text-xs text-muted-foreground">
          Authorized board &ldquo;{board.name}&rdquo; (v{board.scene.version})
          ready for Excalidraw canvas mount.
        </p>
      </section>
    </main>
  );
}
