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
import { OfflineLoadingDescription } from "@/pwa/components/offline-loading-description";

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

        <StatusDescription>
          <OfflineLoadingDescription />
        </StatusDescription>
      </StatusContent>
    </Status>
  );
}
