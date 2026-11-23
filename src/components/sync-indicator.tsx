"use client"

import { useEffect, useState } from "react"

import type { SyncStatus } from "@/hooks/use-workspace-sync"
import { cn } from "@/lib/utils"

type Tone = "ok" | "busy" | "warn" | "bad"

const DOT: Record<Tone, string> = {
  ok: "bg-emerald-500",
  busy: "bg-sky-500 animate-pulse",
  warn: "bg-amber-500",
  bad: "bg-red-500",
}

function ago(at: number, now: number): string {
  const minutes = Math.floor((now - at) / 60_000)

  if (minutes < 1) {
    return "just now"
  }

  if (minutes < 60) {
    return `${minutes} min ago`
  }

  const hours = Math.floor(minutes / 60)

  if (hours < 24) {
    return `${hours} h ago`
  }

  return `${Math.floor(hours / 24)} d ago`
}

function describe(
  status: SyncStatus,
  now: number
): { label: string; tone: Tone } | null {
  switch (status.kind) {
    case "idle":
      return null
    case "syncing":
      return { label: "Syncing...", tone: "busy" }
    case "synced":
      return { label: `Synced ${ago(status.at, now)}`, tone: "ok" }
    case "pending":
      return { label: "Changes not synced yet", tone: "warn" }
    case "offline":
      return { label: "Offline, sync paused", tone: "warn" }
    case "signed-out":
      return { label: "Sign in to sync", tone: "bad" }
    case "unavailable":
      return { label: "Workspace unavailable", tone: "bad" }
    case "partial":
      return { label: "Some images could not be synced", tone: "warn" }
    case "too-large":
      return { label: "Too large to sync", tone: "bad" }
    case "error":
      return { label: "Sync failed, will retry", tone: "bad" }
  }
}

interface SyncIndicatorProps {
  status: SyncStatus
  onSyncNow: () => void
  onSignIn: () => void
}

export function SyncIndicator({
  status,
  onSyncNow,
  onSignIn,
}: SyncIndicatorProps) {
  const [now, setNow] = useState(() => Date.now())

  // Keeps "Synced 5 min ago" fresh.
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(id)
  }, [])

  const info = describe(status, now)

  if (!info) {
    return null
  }

  const needsSignIn = status.kind === "signed-out"

  return (
    <button
      type="button"
      disabled={status.kind === "syncing"}
      onClick={needsSignIn ? onSignIn : onSyncNow}
      title={needsSignIn ? "Sign in" : "Sync now"}
      className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border bg-popover px-3 text-xs text-popover-foreground shadow-sm disabled:cursor-default"
    >
      <span
        aria-hidden="true"
        className={cn("size-2 rounded-full", DOT[info.tone])}
      />
      <span aria-live="polite">{info.label}</span>
    </button>
  )
}
