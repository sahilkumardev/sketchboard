"use client";

import { useOffline } from "next/offline";

export function OfflineLoadingDescription() {
  const isOffline = useOffline();

  return <>{isOffline ? "Waiting for connection…" : "Loading…"}</>;
}
