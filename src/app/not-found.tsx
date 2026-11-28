import { ArrowLeft01Icon, Compass01Icon } from "@hugeicons/core-free-icons"
import Link from "next/link"

import { Icon } from "@/components/ui/icons"
import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants"

export default function NotFoundPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background p-6 text-foreground">
      <section className="w-full max-w-sm border border-border bg-card p-6">
        <div className="mb-4 flex size-10 items-center justify-center border border-border bg-paper text-muted-foreground">
          <Icon icon={Compass01Icon} size={20} strokeWidth={1.75} />
        </div>

        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Error 404
        </p>
        <h1 className="mt-1 text-sm font-semibold tracking-tight">
          Board or page not found
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          This link may have been moved, deleted, or belongs to a workspace you
          do not have access to.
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
            Workspace
          </Link>
        </div>
      </section>
    </main>
  )
}
