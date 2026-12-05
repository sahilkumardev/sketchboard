import type { Metadata } from "next";

import { PrivacyPageView } from "@/components/privacy-page-view";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How SketchBoard handles OAuth authentication, session cookies, uploaded assets, and offline caching.",
};

export default function PrivacyPage() {
  return <PrivacyPageView />;
}
