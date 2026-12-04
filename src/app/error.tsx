"use client";

import Link from "next/link";
import { useEffect } from "react";
import {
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
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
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

        {error.digest ? <StatusMeta>Ref: {error.digest}</StatusMeta> : null}

        <StatusActions>
          <StatusButton variant="primary" onClick={reset}>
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
