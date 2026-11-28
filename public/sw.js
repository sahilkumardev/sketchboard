const CACHE_VERSION = "sketchspace-v1"
const STATIC_CACHE = `${CACHE_VERSION}-static`
const PAGE_CACHE = `${CACHE_VERSION}-pages`

const PRECACHE_ROUTES = ["/", "/offline"]
const STATIC_ASSET_PREFIXES = ["/_next/static/", "/fonts/", "/icons/"]
const BYPASS_PREFIXES = ["/api/", "/auth"]

const sw = globalThis

function isStaticAssetPath(pathname) {
  return STATIC_ASSET_PREFIXES.some((prefix) => pathname.startsWith(prefix))
}

function isCacheablePagePath(pathname) {
  return (
    pathname === "/" ||
    pathname === "/offline" ||
    pathname === "/workspace" ||
    pathname.startsWith("/workspace/")
  )
}

function shouldBypassRequest(request, url) {
  if (request.method !== "GET") {
    return true
  }
  if (url.origin !== sw.location.origin) {
    return true
  }
  if (url.pathname === "/sw.js") {
    return true
  }
  if (BYPASS_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) {
    return true
  }
  if (
    request.headers.get("RSC") === "1" ||
    request.headers.get("Next-Router-Prefetch") === "1" ||
    url.searchParams.has("_rsc")
  ) {
    return true
  }
  return false
}

async function handleStaticAssetRequest(request) {
  const cache = await caches.open(STATIC_CACHE)
  const cachedResponse = await cache.match(request)
  if (cachedResponse) {
    return cachedResponse
  }

  const networkResponse = await fetch(request)
  if (networkResponse.ok && networkResponse.type === "basic") {
    await cache.put(request, networkResponse.clone())
  }
  return networkResponse
}

async function handleNavigationRequest(request, url) {
  const cache = await caches.open(PAGE_CACHE)
  const normalizedCacheKey = new Request(url.pathname, { method: "GET" })

  try {
    const networkResponse = await fetch(request)
    if (
      networkResponse.ok &&
      networkResponse.type === "basic" &&
      !networkResponse.redirected &&
      isCacheablePagePath(url.pathname)
    ) {
      await cache.put(normalizedCacheKey, networkResponse.clone())
    }
    return networkResponse
  } catch {
    const cachedPage = await cache.match(normalizedCacheKey)
    if (cachedPage) {
      return cachedPage
    }

    const offlineFallback = await cache.match("/offline")
    if (offlineFallback) {
      return offlineFallback
    }

    return new Response("Offline", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    })
  }
}

sw.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGE_CACHE)
      .then((cache) => cache.addAll(PRECACHE_ROUTES))
      .then(() => sw.skipWaiting())
  )
})

sw.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== STATIC_CACHE && name !== PAGE_CACHE)
            .map((name) => caches.delete(name))
        )
      )
      .then(() => sw.clients.claim())
  )
})

sw.addEventListener("message", (event) => {
  if (event.data?.type !== "CLEAR_AUTH_PAGES") {
    return
  }

  event.waitUntil(
    caches.open(PAGE_CACHE).then(async (cache) => {
      const cachedRequests = await cache.keys()
      await Promise.all(
        cachedRequests
          .filter((req) => new URL(req.url).pathname.startsWith("/workspace"))
          .map((req) => cache.delete(req))
      )
    })
  )
})

sw.addEventListener("fetch", (event) => {
  const { request } = event
  const url = new URL(request.url)

  if (shouldBypassRequest(request, url)) {
    return
  }

  if (isStaticAssetPath(url.pathname)) {
    event.respondWith(handleStaticAssetRequest(request))
    return
  }

  if (request.mode === "navigate") {
    event.respondWith(handleNavigationRequest(request, url))
  }
})
