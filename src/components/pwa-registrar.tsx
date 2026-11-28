"use client"

import { useEffect } from "react"

export function clearAuthenticatedPwaCache(): void {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) {
    return
  }

  navigator.serviceWorker.controller?.postMessage({
    type: "CLEAR_AUTH_PAGES",
  })
}

export function PwaRegistrar() {
  useEffect(() => {
    if (
      process.env.NODE_ENV !== "production" ||
      !("serviceWorker" in navigator)
    ) {
      return
    }

    navigator.serviceWorker
      .register("/sw.js", {
        scope: "/",
        updateViaCache: "none",
      })
      .catch((error: unknown) => {
        console.error("[pwa] service worker registration failed", error)
      })
  }, [])

  return null
}
