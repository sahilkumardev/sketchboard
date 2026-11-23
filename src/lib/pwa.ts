// Shared by the service worker (src/app/sw.ts) and the app. Keep it free of
// imports so it stays tiny inside the service worker bundle.

/** Cache holding the HTML of pages the signed-in user has opened. */
export const PAGES_CACHE_NAME = "sketchspace-pages"

/**
 * Forget the cached pages. Called on sign-out so the next person on the same
 * browser cannot open a previous user's pages while offline.
 */
export async function clearOfflinePages(): Promise<void> {
  if (typeof caches === "undefined") {
    return
  }

  try {
    await caches.delete(PAGES_CACHE_NAME)
  } catch {
    // Nothing to clear, or the browser refused. Never block sign-out on it.
  }
}
