import { ArrowLeft01Icon, WifiOff01Icon } from "@hugeicons/core-free-icons"
import type { Metadata } from "next"
import Link from "next/link"

import { Icon } from "@/components/ui/icons"
import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants"

export const metadata: Metadata = {
  title: "Offline | SketchSpace",
  robots: { index: false, follow: false },
}

export default function OfflineFallbackPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background p-6 text-foreground">
      <section className="w-full max-w-sm border border-border bg-card p-6">
        <div className="mb-4 flex size-10 items-center justify-center border border-border bg-paper text-muted-foreground">
          <Icon icon={WifiOff01Icon} size={20} strokeWidth={1.75} />
        </div>

        <h1 className="text-sm font-semibold tracking-tight">
          You are offline
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          This board has not been cached on this device yet. Boards you have
          already opened and your local scratchpad remain available offline.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:border-foreground"
          >
            <Icon icon={ArrowLeft01Icon} size={14} strokeWidth={2} />
            Open Scratchpad
          </Link>
          <Link
            href={WORKSPACE_ROOT_PATH}
            className="inline-flex items-center border border-border bg-paper px-3.5 py-2 text-xs font-medium text-foreground outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
          >
            Retry Workspace
          </Link>
        </div>
      </section>
    </main>
  )
}
