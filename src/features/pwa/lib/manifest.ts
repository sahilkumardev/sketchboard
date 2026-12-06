import type { Metadata, MetadataRoute, Viewport } from "next";

import {
  PWA_APP_NAME,
  PWA_APPLE_TOUCH_ICON_PATH,
  PWA_BACKGROUND_COLOR,
  PWA_DESCRIPTION,
  PWA_ICONS,
  PWA_MANIFEST_ID,
  PWA_SCOPE,
  PWA_SHORT_NAME,
  PWA_START_URL,
  PWA_THEME_COLOR,
} from "@/pwa/lib/constants";

export function getPwaManifest(): MetadataRoute.Manifest {
  return {
    id: PWA_MANIFEST_ID,
    name: PWA_APP_NAME,
    short_name: PWA_SHORT_NAME,
    description: PWA_DESCRIPTION,
    start_url: PWA_START_URL,
    scope: PWA_SCOPE,
    display: "standalone",
    orientation: "any",
    background_color: PWA_BACKGROUND_COLOR,
    theme_color: PWA_THEME_COLOR,
    lang: "en",
    dir: "ltr",
    categories: ["productivity", "design", "utilities"],
    launch_handler: {
      client_mode: "navigate-existing",
    },
    icons: PWA_ICONS,
    shortcuts: [
      {
        name: "Open Workspace",
        short_name: "Workspace",
        description: "Open your SketchBoard workspace",
        url: "/",
        icons: [
          {
            src: "/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
        ],
      },
      {
        name: "Sign in",
        short_name: "Sign in",
        description: "Sign in to your SketchBoard account",
        url: "/auth",
        icons: [
          {
            src: "/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
        ],
      },
    ],
  };
}

export const PWA_METADATA: Partial<Metadata> = {
  applicationName: PWA_APP_NAME,
  appleWebApp: {
    capable: true,
    title: PWA_APP_NAME,
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    apple: [
      {
        url: PWA_APPLE_TOUCH_ICON_PATH,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export const PWA_VIEWPORT: Partial<Viewport> = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
