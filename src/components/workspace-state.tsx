import Link from "next/link"

import { AuthSection } from "@/components/auth-section"

const linkClass =
  "text-sm text-muted-foreground underline-offset-4 hover:underline"

/**
 * Shown to every signed-out visitor of /w/<anything>. It is identical whether
 * or not the workspace exists, and it never receives workspace data.
 */
export function LockedWorkspace({ slug }: { slug: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 px-4 text-center">
      <svg
        aria-hidden="true"
        className="size-10 text-muted-foreground"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="11" width="16" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
      <div className="space-y-1">
        <h1 className="text-xl font-semibold">This workspace is locked</h1>
        <p className="text-sm text-muted-foreground">Sign in to open it.</p>
      </div>
      <AuthSection callbackURL={`/w/${encodeURIComponent(slug)}`} />
      <Link href="/" className={linkClass}>
        Back to the default canvas
      </Link>
    </div>
  )
}

/** Signed in, but the workspace is missing or belongs to someone else. */
export function WorkspaceUnavailable() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-xl font-semibold">This workspace is not available</h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        It does not exist, or you do not have access to it. You can create a
        workspace from the panel in the corner.
      </p>
      <Link href="/" className={linkClass}>
        Back to the default canvas
      </Link>
    </div>
  )
}
