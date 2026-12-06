import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { requireWorkspaceContext } from "@/auth/lib/server-session";
import { BoardEditorShell } from "@/boards/components/board-editor-shell";
import { WORKSPACE_ROOT_PATH } from "@/boards/lib/board-types";
import { getAuthorizedBoardForCanvas } from "@/boards/lib/boards-server";
import { buttonVariants } from "@/components/ui/button";
import {
  SplitLoadingMark,
  Status,
  StatusActions,
  StatusContent,
  StatusDescription,
  StatusDots,
  StatusHighlight,
  StatusPrefix,
  StatusTitle,
  StatusVisual,
  statusActionClass,
} from "@/components/ui/status";

export const metadata: Metadata = {
  title: "Board canvas",
};

interface BoardPageProps {
  params: Promise<{ boardId: string }>;
}

async function BoardCanvasContent({ params }: BoardPageProps) {
  const { boardId } = await params;
  const { session } = await requireWorkspaceContext(`/boards/${boardId}`);
  const board = await getAuthorizedBoardForCanvas(session.user.id, boardId);

  if (!board) {
    notFound();
  }

  if (board.trashedAt !== null) {
    return (
      <Status>
        <StatusDots />
        <StatusContent>
          <StatusTitle>
            <StatusPrefix>Board</StatusPrefix>{" "}
            <StatusHighlight>in trash</StatusHighlight>
          </StatusTitle>
          <StatusDescription>
            Restore “{board.title}” from {board.organizationName} trash before
            editing its canvas.
          </StatusDescription>
          <StatusActions>
            <Link
              href={WORKSPACE_ROOT_PATH}
              className={statusActionClass("primary")}
            >
              Back to Workspace
            </Link>
            <Link
              href="/"
              className={buttonVariants({
                variant: "secondary",
                size: "lg",
                pill: true,
              })}
            >
              Open quick canvas
            </Link>
          </StatusActions>
        </StatusContent>
      </Status>
    );
  }

  return <BoardEditorShell board={board} />;
}

export default function BoardCanvasPage(props: BoardPageProps) {
  return (
    <Suspense
      fallback={
        <Status>
          <StatusDots />
          <StatusContent>
            <progress aria-label="Loading board" className="sr-only" />
            <StatusVisual>
              <SplitLoadingMark />
            </StatusVisual>
            <StatusTitle>
              <StatusPrefix>Opening</StatusPrefix>{" "}
              <StatusHighlight>board canvas</StatusHighlight>
            </StatusTitle>
          </StatusContent>
        </Status>
      }
    >
      <BoardCanvasContent params={props.params} />
    </Suspense>
  );
}
