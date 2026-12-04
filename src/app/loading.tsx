import {
  SplitLoadingMark,
  Status,
  StatusContent,
  StatusDescription,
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
        <progress aria-label="Loading SketchBoard" className="sr-only" />

        <StatusVisual>
          <SplitLoadingMark />
        </StatusVisual>

        <StatusTitle>
          <StatusPrefix>Unrolling</StatusPrefix>{" "}
          <StatusHighlight>Your Canvas</StatusHighlight>
        </StatusTitle>

        <StatusDescription>
          Preparing your SketchBoard workspace and syncing the latest strokes.
        </StatusDescription>
      </StatusContent>
    </Status>
  );
}
