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
    <Status role="alert">
      <StatusDots />

      <StatusContent>
        <StatusVisual>
          <SplitDisplayCode left="5" center="0" right="0" />
        </StatusVisual>

        <StatusTitle>
          <StatusPrefix>Canvas</StatusPrefix>{" "}
          <StatusHighlight>Hit a Snag</StatusHighlight>
        </StatusTitle>

        <StatusDescription>
          Something went wrong while rendering this board. Try reloading the
          view or head back to your workspace.
        </StatusDescription>

        {digest ? <StatusMeta>Ref: {digest}</StatusMeta> : null}

        <StatusActions>
          <StatusButton variant="primary" onClick={() => retry()}>
            Reload Board
          </StatusButton>
          <Link href="/" className={statusActionClass("secondary")}>
            Back to Workspace
          </Link>
        </StatusActions>
      </StatusContent>
    </Status>
  );
}
