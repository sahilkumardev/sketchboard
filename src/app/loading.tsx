import {
  SplitLoadingMark,
  Status,
  StatusContent,
  StatusDots,
  StatusHighlight,
  StatusPrefix,
  StatusTitle,
  StatusVisual,
} from "@/components/ui/status";

export default function Loading() {
  return (
    <Status>
      <StatusDots />

      <StatusContent>
        <progress aria-label="Loading workspace" className="sr-only" />

        <StatusVisual>
          <SplitLoadingMark />
        </StatusVisual>

        <StatusTitle>
          <StatusPrefix>Preparing</StatusPrefix>{" "}
          <StatusHighlight>your workspace</StatusHighlight>
        </StatusTitle>
      </StatusContent>
    </Status>
  );
}
