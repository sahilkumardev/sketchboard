"use client"

import { Alert02Icon, RefreshIcon } from "@hugeicons/core-free-icons"
import Link from "next/link"
import { useEffect } from "react"

import { Icon } from "@/components/ui/icons"

export default function AppErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("[app] unhandled route error", error)
  }, [error])

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background p-6 text-foreground">
      <section className="w-full max-w-sm border border-border bg-card p-6">
        <div className="mb-4 flex size-10 items-center justify-center border border-destructive/40 bg-destructive/5 text-destructive">
          <Icon icon={Alert02Icon} size={20} strokeWidth={1.75} />
        </div>

        <h1 className="text-sm font-semibold tracking-tight">
          Something went wrong
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          Your local canvas drafts in browser storage remain safe. Retry loading
          this view or return to the scratchpad.
        </p>

        {error.digest ? (
          <p className="mt-2 font-mono text-[11px] text-muted-foreground">
            Ref: {error.digest}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:border-foreground"
          >
            <Icon icon={RefreshIcon} size={14} strokeWidth={2} />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center border border-border bg-paper px-3.5 py-2 text-xs font-medium text-foreground outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
          >
            Open Scratchpad
          </Link>
        </div>
      </section>
    </main>
  )
}
