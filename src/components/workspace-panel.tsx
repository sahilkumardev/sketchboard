"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState, useTransition } from "react"

import { createWorkspace, deleteWorkspace } from "@/actions/actions"
import { deleteScene } from "@/lib/scene-storage"
import { cn } from "@/lib/utils"
import {
  type WorkspaceSummary,
  workspaceSceneId,
} from "@/schemas/workspace-schema"

interface WorkspacePanelProps {
  signedIn: boolean
  workspaces: WorkspaceSummary[]
  /** Slug of the open workspace, or null on the default canvas. */
  currentSlug: string | null
}

const rowClass = (active: boolean) =>
  cn(
    "flex min-w-0 items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent",
    active && "bg-accent font-medium"
  )

export function WorkspacePanel({
  signedIn,
  workspaces,
  currentSlug,
}: WorkspacePanelProps) {
  const router = useRouter()
  const pathname = usePathname()
  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const current = workspaces.find((workspace) => workspace.slug === currentSlug)
  const label = current?.name ?? currentSlug ?? "Default canvas"

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) {
      return
    }

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)

    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  function handleCreate(formData: FormData) {
    setError(null)

    startTransition(async () => {
      const result = await createWorkspace({
        name: String(formData.get("name") ?? ""),
      })

      if (!result.ok) {
        setError(result.error)
        return
      }

      setOpen(false)
      router.push(`/w/${result.slug}`)
    })
  }

  function handleDelete(workspace: WorkspaceSummary) {
    const confirmed = window.confirm(
      `Delete "${workspace.name}"? Its drawing on this device is deleted too.`
    )

    if (!confirmed) {
      return
    }

    setError(null)

    startTransition(async () => {
      const result = await deleteWorkspace({ workspaceId: workspace.id })

      if (!result.ok) {
        setError(result.error)
        return
      }

      await deleteScene(workspaceSceneId(workspace.id))
      setOpen(false)
      router.push("/")
    })
  }

  return (
    <div ref={rootRef} className="fixed bottom-4 left-4 z-10">
      {open ? (
        <div className="absolute bottom-full mb-2 w-72 rounded-xl border bg-popover p-2 text-popover-foreground shadow-lg">
          <nav aria-label="Workspaces">
            <ul className="max-h-56 space-y-0.5 overflow-y-auto">
              <li>
                <Link
                  href="/"
                  prefetch={false}
                  onClick={() => setOpen(false)}
                  className={rowClass(currentSlug === null)}
                >
                  <span className="truncate">Default canvas</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    this device only
                  </span>
                </Link>
              </li>
              {workspaces.map((workspace) => (
                <li key={workspace.id} className="flex items-center gap-1">
                  <Link
                    href={`/w/${workspace.slug}`}
                    prefetch={false}
                    onClick={() => setOpen(false)}
                    className={cn(
                      rowClass(workspace.slug === currentSlug),
                      "flex-1"
                    )}
                  >
                    <span className="truncate">{workspace.name}</span>
                  </Link>
                  {workspace.canManage ? (
                    <button
                      type="button"
                      disabled={isPending}
                      aria-label={`Delete ${workspace.name}`}
                      onClick={() => handleDelete(workspace)}
                      className="cursor-pointer rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-destructive disabled:opacity-50"
                    >
                      ×
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-2 border-t pt-2">
            {signedIn ? (
              <form action={handleCreate} className="flex gap-2">
                <input
                  name="name"
                  required
                  minLength={3}
                  maxLength={40}
                  autoComplete="off"
                  placeholder="New workspace name"
                  aria-label="New workspace name"
                  className="h-9 min-w-0 flex-1 rounded-md border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button
                  type="submit"
                  disabled={isPending}
                  className="h-9 shrink-0 cursor-pointer rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground disabled:opacity-50"
                >
                  {isPending ? "..." : "Create"}
                </button>
              </form>
            ) : (
              <Link
                href={`/auth?callbackUrl=${encodeURIComponent(pathname)}`}
                className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent"
              >
                Sign in to use workspaces
              </Link>
            )}

            {error ? (
              <p role="alert" className="mt-2 text-xs text-destructive">
                {error}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 max-w-60 cursor-pointer items-center gap-2 rounded-lg border bg-popover px-3 text-sm text-popover-foreground shadow-md"
      >
        <span className="truncate">{label}</span>
        <svg
          aria-hidden="true"
          className={cn(
            "size-3.5 shrink-0 transition-transform",
            open && "rotate-180"
          )}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 15 6-6 6 6" />
        </svg>
      </button>
    </div>
  )
}
