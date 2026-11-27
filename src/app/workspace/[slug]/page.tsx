import Link from "next/link"

import { BoardEditorShell } from "@/features/canvas/components/board-editor-shell"
import {
  KEYBOARD_FOCUS_OUTLINE,
  WORKSPACE_ROOT_PATH,
} from "@/features/workspace/lib/constants"
import { getAuthorizedWorkspaceBoardBySlug } from "@/features/workspace/lib/queries"
import { cn } from "@/lib/utils"

interface WorkspaceBoardPageProps {
  params: Promise<{ slug: string }>
}

export default async function WorkspaceBoardPage({
  params,
}: WorkspaceBoardPageProps) {
  const { slug } = await params
  const board = await getAuthorizedWorkspaceBoardBySlug(slug)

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
              KEYBOARD_FOCUS_OUTLINE
            )}
          >
            Back to Workspace
          </Link>
        </div>
      </main>
    )
  }

  return <BoardEditorShell board={board} />
}
