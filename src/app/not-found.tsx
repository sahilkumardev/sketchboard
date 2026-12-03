import { ArrowLeft01Icon, Compass01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { BOARDS_ROOT_PATH } from "@/utils/app-constants";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-background p-6 text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[20px_20px] mask-[radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />

      <section className="relative w-full max-w-md animate-fade-up border border-border bg-card motion-reduce:animate-none">
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Icon icon={Compass01Icon} size={14} strokeWidth={1.75} />
            Not found
          </span>
          <span className="font-mono text-xs text-muted-foreground">404</span>
        </header>

        <div className="px-5 py-8">
          <h1 className="text-lg font-semibold tracking-tight">
            Board or page not found
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            This link may have been moved, deleted, or belongs to a workspace
            you do not have access to.
          </p>
        </div>

        <footer className="flex flex-wrap items-center gap-2 border-t border-border bg-paper px-5 py-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:border-foreground"
          >
            <Icon
              icon={ArrowLeft01Icon}
              size={14}
              strokeWidth={2}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            Open Scratchpad
          </Link>
          <Link
            href={BOARDS_ROOT_PATH}
            className="inline-flex items-center border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
          >
            Boards
          </Link>
        </footer>
      </section>
    </main>
  );
}
