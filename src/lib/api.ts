import { NextResponse } from "next/server"

import { getWorkspaceAccess } from "@/lib/workspace-access"

// Shared by the scene and file route handlers.

// Never cache: this is private, per-user data.
const NO_STORE = { "Cache-Control": "no-store" }

export function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE })
}

// Same gate as the /w/<slug> page: session first, then workspace membership.
// A missing workspace and a workspace you do not belong to both answer 404.
export async function authorize(slug: string) {
  const access = await getWorkspaceAccess(slug)

  if (access.status === "signed-out") {
    return { response: json({ error: "unauthorized" }, 401) }
  }

  if (access.status === "unavailable") {
    return { response: json({ error: "not_found" }, 404) }
  }

  return { workspace: access.workspace }
}

// Cross-site request defense on top of the SameSite session cookie: browsers
// send Origin on PUT, and it must match this site.
export function isCrossSite(request: Request): boolean {
  const origin = request.headers.get("origin")

  return Boolean(origin) && origin !== new URL(request.url).origin
}
