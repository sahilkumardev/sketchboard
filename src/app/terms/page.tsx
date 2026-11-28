import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import Link from "next/link";

import { Icon } from "@/components/ui/icons";
import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service | SketchSpace",
  description:
    "Terms governing the use of SketchSpace whiteboards and cloud workspaces.",
};

const TERMS_SECTIONS = [
  {
    id: "service",
    title: "1. Service Scope",
    body: "SketchSpace provides an infinite-canvas whiteboard accessible locally in your browser without an account, and optionally synced to a cloud workspace when you sign in via Google or GitHub.",
  },
  {
    id: "ownership",
    title: "2. Your Content & Ownership",
    body: "You retain full ownership of all diagrams, text, and images you create or upload to SketchSpace. We only store and process your boards and image assets to render, sync, and back up your workspace.",
  },
  {
    id: "limits",
    title: "3. Acceptable Use & Workspace Quotas",
    body: "Do not upload unlawful, malicious, or infringing material or attempt to bypass tenant isolation or storage quotas. Cloud workspaces enforce per-board element, image size (5 MB), and file count limits to keep syncing fast and reliable.",
  },
  {
    id: "availability",
    title: "4. Local Storage & Availability",
    body: "Guest scratchpads and offline edits are stored in your browser's IndexedDB. Clearing browser site data removes unsynced local drafts. While we aim for reliable cloud syncing, you should export critical diagrams periodically.",
  },
  {
    id: "termination",
    title: "5. Deletion & Account Closure",
    body: "You may move boards to Trash or permanently delete them at any time. Permanently deleting a board removes its scene data and associated cloud image assets.",
  },
] as const;

export default function TermsPage() {
  return (
    <main className="min-h-dvh bg-background px-4 py-10 text-foreground sm:px-6">
      <article className="mx-auto max-w-2xl border border-border bg-card">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground"
          >
            <Icon icon={ArrowLeft01Icon} size={14} strokeWidth={2} />
            Back to Canvas
          </Link>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Effective Nov 2026
          </span>
        </header>

        <div className="border-b border-border bg-paper px-6 py-6">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Legal
          </p>
          <h1 className="mt-1 text-lg font-semibold tracking-tight">
            Terms of Service
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Simple terms for using SketchSpace locally and with cloud
            workspaces.
          </p>
        </div>

        <div className="divide-y divide-border">
          {TERMS_SECTIONS.map((section) => (
            <section key={section.id} className="px-6 py-5">
              <h2 className="text-sm font-semibold tracking-tight">
                {section.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-paper px-6 py-4 text-xs">
          <Link
            href="/privacy"
            className="font-medium text-foreground underline underline-offset-4 outline-none hover:text-primary focus-visible:text-primary"
          >
            Read Privacy Policy
          </Link>
          <Link
            href={WORKSPACE_ROOT_PATH}
            className="border border-border bg-card px-3 py-1.5 font-medium text-foreground outline-none transition-colors hover:border-foreground focus-visible:border-foreground"
          >
            Open Workspace
          </Link>
        </footer>
      </article>
    </main>
  );
}
