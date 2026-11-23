/// <reference lib="esnext" />
/// <reference lib="webworker" />
import type {
  PrecacheEntry,
  RuntimeCaching,
  SerwistGlobalConfig,
} from "serwist"
import {
  CacheFirst,
  ExpirationPlugin,
  NetworkFirst,
  Serwist,
  StaleWhileRevalidate,
} from "serwist"

import { PAGES_CACHE_NAME } from "@/lib/pwa"

// Injected by Serwist at build time.
declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined
  }
}

declare const self: ServiceWorkerGlobalScope

const YEAR_IN_SECONDS = 60 * 60 * 24 * 365

// true  = pages you have already opened (the default canvas and your
//         workspaces) also open when you are offline. The drawing itself is
//         always read from this device, so nothing new is exposed.
// false = those pages need a connection, so a workspace stays locked offline.
const CACHE_PAGES_FOR_OFFLINE = true

// Only the entries below are cached. Everything else, in particular /api/*
// (scenes, images, auth), is never cached by the service worker, so private
// data is not kept in a cache and nothing stale is served.
const runtimeCaching: RuntimeCaching[] = [
  {
    // Build output has a content hash in its URL, so a URL never changes.
    matcher: ({ sameOrigin, url }) =>
      sameOrigin && url.pathname.startsWith("/_next/static/"),
    handler: new CacheFirst({
      cacheName: "sketchspace-static",
      plugins: [
        new ExpirationPlugin({
          maxEntries: 200,
          maxAgeSeconds: YEAR_IN_SECONDS,
        }),
      ],
    }),
  },
  {
    // Self-hosted Excalidraw fonts (public/fonts). Only the fonts you have
    // used online are available offline.
    matcher: ({ sameOrigin, url }) =>
      sameOrigin && url.pathname.startsWith("/fonts/"),
    handler: new CacheFirst({
      cacheName: "sketchspace-fonts",
      plugins: [
        new ExpirationPlugin({
          maxEntries: 100,
          maxAgeSeconds: YEAR_IN_SECONDS,
        }),
      ],
    }),
  },
  {
    matcher: ({ sameOrigin, url }) =>
      sameOrigin && url.pathname.startsWith("/icons/"),
    handler: new StaleWhileRevalidate({ cacheName: "sketchspace-icons" }),
  },
]

if (CACHE_PAGES_FOR_OFFLINE) {
  runtimeCaching.push({
    // Network first: online you always get the fresh, access-checked page.
    // The cached copy is only used when the network does not answer.
    matcher: ({ request, sameOrigin, url }) =>
      sameOrigin &&
      request.mode === "navigate" &&
      (url.pathname === "/" || url.pathname.startsWith("/w/")),
    handler: new NetworkFirst({
      cacheName: PAGES_CACHE_NAME,
      networkTimeoutSeconds: 3,
      plugins: [new ExpirationPlugin({ maxEntries: 20 })],
    }),
  })
}

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching,
  fallbacks: {
    entries: [
      {
        url: "/offline",
        matcher({ request }) {
          return request.destination === "document"
        },
      },
    ],
  },
})

serwist.addEventListeners()
