"use client";

import Link from "next/link";
import { useEffect } from "react";

import {
  getErrorDigest,
  SplitDisplayCode,
  Status,
  StatusActions,
  StatusButton,
  StatusContent,
  StatusDescription,
  StatusDots,
  StatusHighlight,
  StatusMeta,
  StatusPrefix,
  StatusTitle,
  StatusVisual,
  statusActionClass,
} from "@/components/ui/status";

interface ErrorPageProps {
  error: unknown;
  retry: () => void;
}

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  const digest = getErrorDigest(error);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Status>
      <StatusDots />

      <StatusContent>
        <StatusVisual>
          <SplitDisplayCode left="5" center="0" right="0" />
        </StatusVisual>

        <div role="alert" className="flex flex-col items-center">
          <StatusTitle>
            <StatusPrefix>Unable to load</StatusPrefix>{" "}
            <StatusHighlight>this board</StatusHighlight>
          </StatusTitle>

          <StatusDescription>
            An error interrupted rendering for this board. Reload the board or
            return to your workspace.
          </StatusDescription>
        </div>

        {digest ? <StatusMeta>Ref: {digest}</StatusMeta> : null}

        <StatusActions>
          <StatusButton variant="primary" onClick={() => retry()}>
            Reload board
          </StatusButton>
          <Link href="/" className={statusActionClass("secondary")}>
            Back to workspace
          </Link>
        </StatusActions>
      </StatusContent>
    </Status>
  );
}
