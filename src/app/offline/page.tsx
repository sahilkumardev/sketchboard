import type { Metadata } from "next";

import { OfflinePageView } from "@/pwa/components/offline-page-view";

export const metadata: Metadata = {
  title: "Offline",
};

export default function OfflinePage() {
  return <OfflinePageView />;
}
