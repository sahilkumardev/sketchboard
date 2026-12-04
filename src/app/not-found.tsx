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
  title: "Board Not Found",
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
          <StatusPrefix>Off canvas.</StatusPrefix>{" "}
          <StatusHighlight>Board not Found</StatusHighlight>
        </StatusTitle>

        <StatusDescription>
          This board or link doesn&apos;t exist on SketchBoard, it may have been
          deleted, moved, or the URL is off.
        </StatusDescription>

        <StatusActions>
          <Link href="/" className={statusActionClass("primary")}>
            Back to Workspace
          </Link>
        </StatusActions>
      </StatusContent>
    </Status>
  );
}
