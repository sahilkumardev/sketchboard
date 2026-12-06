import type { MetadataRoute } from "next";

import { getPwaManifest } from "@/pwa/lib/manifest";

export default function manifest(): MetadataRoute.Manifest {
  return getPwaManifest();
}
