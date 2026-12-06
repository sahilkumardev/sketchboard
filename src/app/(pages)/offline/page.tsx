import type { Metadata } from "next";

import { OfflinePageView } from "@/components/offline-page-view";

export const metadata: Metadata = {
  title: "Offline",
  description:
    "Live connectivity status, automatic request recovery, and offline cache controls for SketchBoard.",
};

export default function OfflinePage() {
  return <OfflinePageView />;
}
