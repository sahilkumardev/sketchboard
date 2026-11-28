import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import Link from "next/link";

import { Icon } from "@/components/ui/icons";
import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | SketchSpace",
  description:
    "How SketchSpace handles local browser storage, authentication, and cloud board assets.",
};

const PRIVACY_SECTIONS = [
  {
    id: "local-first",
    title: "1. Guest Mode & Local Browser Storage",
    body: "When using SketchSpace without signing in, your drawings and pasted images stay exclusively in your browser's IndexedDB and are never uploaded to our servers.",
  },
  {
    id: "account-data",
    title: "2. Account & Authentication Data",
    body: "When you sign in using Google or GitHub OAuth, we store your name, email address, profile avatar, and active session identifiers to authenticate your workspace access.",
  },
  {
    id: "workspace-storage",
    title: "3. Cloud Boards & Private Image Assets",
    body: "Synced board JSON scenes are stored in PostgreSQL scoped to your workspace organization. Pasted images are stored in tenant-isolated private folders and delivered only after server-side session and workspace membership verification.",
  },
  {
    id: "deletion",
    title: "4. Automatic Pruning & Deletion",
    body: "Images removed from a synced board are pruned from cloud storage automatically during scene sync. Permanently deleting a board from Trash purges its database scene and all associated cloud image assets. Signing out clears cached authenticated pages from your browser's offline cache.",
  },
  {
    id: "third-parties",
    title: "5. Infrastructure Providers",
    body: "We rely only on essential infrastructure providers—PostgreSQL hosting for board metadata/scenes, Cloudinary for private image assets, and OAuth providers (Google/GitHub) for sign-in. We never sell your data or run third-party ad trackers.",
  },
] as const;

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            How SketchSpace stores your drawings locally and protects synced
            cloud workspaces.
          </p>
        </div>

        <div className="divide-y divide-border">
          {PRIVACY_SECTIONS.map((section) => (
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
            href="/terms"
            className="font-medium text-foreground underline underline-offset-4 outline-none hover:text-primary focus-visible:text-primary"
          >
            Read Terms of Service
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
