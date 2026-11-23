import { headers } from "next/headers"
import { cache } from "react"

import { auth } from "@/lib/auth"

/**
 * The current Better Auth session, or null when signed out. Cached per
 * request, so pages, helpers and server actions can all call it freely.
 */
export const getServerSession = cache(async () =>
  auth.api.getSession({ headers: await headers() })
)
