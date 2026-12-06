export const PWA_APP_NAME = "SketchBoard";
export const PWA_SHORT_NAME = "SketchBoard";
export const PWA_DESCRIPTION =
  "Infinite-canvas workspace for diagrams, architecture, and rough ideas.";

export const PWA_MANIFEST_ID = "/";
export const PWA_START_URL = "/";
export const PWA_SCOPE = "/";
export const PWA_OFFLINE_PATH = "/offline";

export const PWA_BACKGROUND_COLOR = "#0a0a0a";
export const PWA_THEME_COLOR = "#0a0a0a";

export const PWA_APPLE_TOUCH_ICON_PATH = "/icons/apple-touch-icon.png";
export const PWA_NOTIFICATION_ICON_PATH = "/icons/icon-192x192.png";
export const PWA_NOTIFICATION_BADGE_PATH = "/icons/badge-72x72.png";

export const PWA_ICONS = [
  {
    src: "/icons/icon-192x192.png",
    sizes: "192x192",
    type: "image/png",
    purpose: "any" as const,
  },
  {
    src: "/icons/icon-512x512.png",
    sizes: "512x512",
    type: "image/png",
    purpose: "any" as const,
  },
  {
    src: "/icons/icon-maskable-192x192.png",
    sizes: "192x192",
    type: "image/png",
    purpose: "maskable" as const,
  },
  {
    src: "/icons/icon-maskable-512x512.png",
    sizes: "512x512",
    type: "image/png",
    purpose: "maskable" as const,
  },
];

export const PWA_CACHE_VERSION = "v1";
export const PWA_CACHE_PREFIX = "sketchboard-";
export const PWA_SHELL_CACHE = `${PWA_CACHE_PREFIX}shell-${PWA_CACHE_VERSION}`;
export const PWA_ASSET_CACHE = `${PWA_CACHE_PREFIX}assets-${PWA_CACHE_VERSION}`;

export const PWA_PRECACHE_URLS = [
  PWA_OFFLINE_PATH,
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
  "/icons/icon-maskable-192x192.png",
  "/icons/icon-maskable-512x512.png",
  PWA_APPLE_TOUCH_ICON_PATH,
  PWA_NOTIFICATION_BADGE_PATH,
] as const;

export const PWA_SW_PATH_PREFIX = "/_next/static/service-worker/";

export const PWA_SW_MESSAGE_TYPES = {
  SKIP_WAITING: "SKETCHBOARD_SKIP_WAITING",
  CLEAR_CACHES: "SKETCHBOARD_CLEAR_CACHES",
} as const;
