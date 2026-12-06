import {
  PWA_APP_NAME,
  PWA_ASSET_CACHE,
  PWA_CACHE_PREFIX,
  PWA_NOTIFICATION_BADGE_PATH,
  PWA_NOTIFICATION_ICON_PATH,
  PWA_PRECACHE_URLS,
  PWA_SHELL_CACHE,
  PWA_START_URL,
  PWA_SW_MESSAGE_TYPES,
  PWA_SW_PATH_PREFIX,
} from "@/pwa/lib/constants";

interface SwExtendableEvent extends Event {
  waitUntil(promise: Promise<unknown>): void;
}

interface SwFetchEvent extends SwExtendableEvent {
  readonly request: Request;
  respondWith(response: Response | PromiseLike<Response>): void;
}

interface SwMessageEvent extends SwExtendableEvent {
  readonly data: unknown;
}

interface SwPushMessageData {
  json(): unknown;
  text(): string;
}

interface SwPushEvent extends SwExtendableEvent {
  readonly data: SwPushMessageData | null;
}

interface SwNotificationEvent extends SwExtendableEvent {
  readonly action: string;
  readonly notification: Notification;
}

interface SwWindowClient {
  readonly url: string;
  focus(): Promise<SwWindowClient>;
  navigate?(url: string): Promise<SwWindowClient | null>;
}

interface SwClients {
  claim(): Promise<void>;
  matchAll(options?: {
    type?: "window" | "worker" | "sharedworker" | "all";
    includeUncontrolled?: boolean;
  }): Promise<SwWindowClient[]>;
  openWindow(url: string): Promise<SwWindowClient | null>;
}

interface SwRegistration extends ServiceWorkerRegistration {
  showNotification(title: string, options?: NotificationOptions): Promise<void>;
}

interface SwGlobalScope {
  readonly location: Location;
  readonly registration: SwRegistration;
  readonly clients: SwClients;
  skipWaiting(): Promise<void>;
  addEventListener(
    type: "install" | "activate",
    listener: (event: SwExtendableEvent) => void,
  ): void;
  addEventListener(
    type: "fetch",
    listener: (event: SwFetchEvent) => void,
  ): void;
  addEventListener(
    type: "message",
    listener: (event: SwMessageEvent) => void,
  ): void;
  addEventListener(type: "push", listener: (event: SwPushEvent) => void): void;
  addEventListener(
    type: "notificationclick",
    listener: (event: SwNotificationEvent) => void,
  ): void;
}

interface PushNotificationPayload {
  title?: string;
  body?: string;
  icon?: string;
  badge?: string;
  url?: string;
  tag?: string;
}

const sw = globalThis as unknown as SwGlobalScope;
const ACTIVE_CACHES = new Set([PWA_SHELL_CACHE, PWA_ASSET_CACHE]);

function isSafeCacheableResponse(response: Response): boolean {
  return response.ok && response.type === "basic";
}

function resolveSameOriginUrl(rawUrl: unknown): string {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) {
    return new URL("/", sw.location.origin).href;
  }

  try {
    const resolved = new URL(rawUrl, sw.location.origin);
    if (resolved.origin !== sw.location.origin) {
      return new URL("/", sw.location.origin).href;
    }

    return resolved.href;
  } catch {
    return new URL("/", sw.location.origin).href;
  }
}

async function warmShellStaticAssets(html: string): Promise<void> {
  const matches = html.matchAll(/\/_next\/static\/[^\s"'<>\\]+?\.(?:js|css)/g);
  const assetPaths = new Set<string>();
  for (const match of matches) {
    if (match[0]) {
      assetPaths.add(match[0]);
    }
  }

  if (assetPaths.size === 0) {
    return;
  }

  const assetCache = await caches.open(PWA_ASSET_CACHE);
  await Promise.allSettled(
    Array.from(assetPaths, async (assetPath) => {
      const existing = await assetCache.match(assetPath);
      if (existing) {
        return;
      }

      const response = await fetch(assetPath);
      if (isSafeCacheableResponse(response)) {
        await assetCache.put(assetPath, response);
      }
    }),
  );
}

async function precacheShell(): Promise<void> {
  const cache = await caches.open(PWA_SHELL_CACHE);

  await Promise.allSettled(
    PWA_PRECACHE_URLS.map(async (url) => {
      const request = new Request(url, { cache: "reload" });
      const response = await fetch(request);
      if (isSafeCacheableResponse(response)) {
        await cache.put(url, response.clone());
        if (url === PWA_START_URL) {
          const html = await response.text();
          await warmShellStaticAssets(html);
        }
      }
    }),
  );
}

async function cleanupLegacyCaches(): Promise<void> {
  const cacheNames = await caches.keys();
  await Promise.all(
    cacheNames
      .filter(
        (name) => name.startsWith(PWA_CACHE_PREFIX) && !ACTIVE_CACHES.has(name),
      )
      .map((name) => caches.delete(name)),
  );
}

async function handleNavigationRequest(request: Request): Promise<Response> {
  const requestUrl = new URL(request.url);

  try {
    const response = await fetch(request);
    if (
      requestUrl.pathname === PWA_START_URL &&
      isSafeCacheableResponse(response)
    ) {
      const shellCache = await caches.open(PWA_SHELL_CACHE);
      await shellCache.put(PWA_START_URL, response.clone());
    }
    return response;
  } catch {
    const shellCache = await caches.open(PWA_SHELL_CACHE);
    const cachedRoot = await shellCache.match(PWA_START_URL);
    return cachedRoot ?? Response.error();
  }
}

async function handleImmutableNextAsset(request: Request): Promise<Response> {
  const cache = await caches.open(PWA_ASSET_CACHE);
  const cached = await cache.match(request);
  if (cached) {
    return cached;
  }

  const response = await fetch(request);
  const cacheControl = response.headers.get("cache-control") ?? "";

  if (isSafeCacheableResponse(response) && cacheControl.includes("immutable")) {
    await cache.put(request, response.clone());
  }

  return response;
}

async function handleStaleWhileRevalidate(
  event: SwFetchEvent,
  request: Request,
): Promise<Response> {
  const cache = await caches.open(PWA_ASSET_CACHE);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then(async (response) => {
      if (isSafeCacheableResponse(response)) {
        await cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => undefined);

  if (cached) {
    event.waitUntil(networkPromise);
    return cached;
  }

  const networkResponse = await networkPromise;
  return networkResponse ?? Response.error();
}

async function handleNetworkFirstAsset(request: Request): Promise<Response> {
  const cache = await caches.open(PWA_ASSET_CACHE);

  try {
    const response = await fetch(request);
    if (isSafeCacheableResponse(response)) {
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await cache.match(request);
    return cached ?? Response.error();
  }
}

sw.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      await precacheShell();
      // Activate immediately on initial install; subsequent updates wait for explicit prompt.
      if (!sw.registration.active) {
        await sw.skipWaiting();
      }
    })(),
  );
});

sw.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await cleanupLegacyCaches();
      await sw.clients.claim();
    })(),
  );
});

sw.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET" || request.headers.has("range")) {
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== sw.location.origin) {
    return;
  }

  if (
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith(PWA_SW_PATH_PREFIX)
  ) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(handleNavigationRequest(request));
    return;
  }

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(handleImmutableNextAsset(request));
    return;
  }

  if (
    url.pathname.startsWith("/icons/") ||
    url.pathname.startsWith("/assets/")
  ) {
    event.respondWith(handleStaleWhileRevalidate(event, request));
    return;
  }

  if (url.pathname === "/manifest.webmanifest") {
    event.respondWith(handleNetworkFirstAsset(request));
  }
});

sw.addEventListener("message", (event) => {
  const data = event.data as { type?: string } | null;
  if (!data || typeof data.type !== "string") {
    return;
  }

  if (data.type === PWA_SW_MESSAGE_TYPES.SKIP_WAITING) {
    event.waitUntil(sw.skipWaiting());
    return;
  }

  if (data.type === PWA_SW_MESSAGE_TYPES.CLEAR_CACHES) {
    event.waitUntil(
      (async () => {
        await caches.delete(PWA_ASSET_CACHE);
        await precacheShell();
      })(),
    );
  }
});

sw.addEventListener("push", (event) => {
  if (!event.data) {
    return;
  }

  let payload: PushNotificationPayload;
  try {
    const parsed = event.data.json();
    payload =
      typeof parsed === "object" && parsed !== null
        ? (parsed as PushNotificationPayload)
        : { body: String(parsed) };
  } catch {
    payload = { body: event.data.text() };
  }

  const title = payload.title?.trim() || PWA_APP_NAME;
  const targetUrl = resolveSameOriginUrl(payload.url);

  event.waitUntil(
    sw.registration.showNotification(title, {
      body: payload.body ?? "",
      icon: payload.icon ?? PWA_NOTIFICATION_ICON_PATH,
      badge: payload.badge ?? PWA_NOTIFICATION_BADGE_PATH,
      tag: payload.tag,
      data: {
        url: targetUrl,
      },
    }),
  );
});

sw.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const notificationData = event.notification.data as
    | { url?: unknown }
    | null
    | undefined;
  const targetUrl = resolveSameOriginUrl(notificationData?.url);

  event.waitUntil(
    (async () => {
      const windowClients = await sw.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });

      for (const client of windowClients) {
        if (client.url === targetUrl) {
          await client.focus();
          return;
        }
      }

      const firstSameOrigin = windowClients.find((client) =>
        client.url.startsWith(sw.location.origin),
      );
      if (firstSameOrigin) {
        if (typeof firstSameOrigin.navigate === "function") {
          await firstSameOrigin.navigate(targetUrl);
        }
        await firstSameOrigin.focus();
        return;
      }

      await sw.clients.openWindow(targetUrl);
    })(),
  );
});
