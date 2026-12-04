import type { Metadata } from "next";
import Link from "next/link";

import {
  SplitDisplayCode,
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
  title: "Board not found",
};

export default function NotFound() {
  return (
    <Status>
      <StatusDots />

      <StatusContent>
        <StatusVisual>
          <SplitDisplayCode left="4" center="0" right="4" />
        </StatusVisual>

        <StatusTitle>
          <StatusPrefix>Board</StatusPrefix>{" "}
          <StatusHighlight>not found</StatusHighlight>
        </StatusTitle>

        <StatusDescription>
          This board doesn’t exist on SketchBoard. It may have been deleted,
          moved, or the URL may be incorrect.
        </StatusDescription>

        <StatusActions>
          <Link href="/" className={statusActionClass("primary")}>
            Back to workspace
          </Link>
        </StatusActions>
      </StatusContent>
    </Status>
  );
}
