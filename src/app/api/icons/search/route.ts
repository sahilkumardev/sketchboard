import { NextResponse } from "next/server"
import { z } from "zod"

import type { IconSearchResponse } from "@/features/icons/lib/types"
import {
  getCuratedDailyIcons,
  searchHugeiconsCatalog,
} from "@/features/icons/server/hugeicons-catalog"

const SEARCH_QUERY_SCHEMA = z.object({
  q: z.string().trim().max(64).default(""),
  limit: z.coerce.number().int().min(1).max(60).default(48),
})

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const parsed = SEARCH_QUERY_SCHEMA.safeParse({
    q: searchParams.get("q") ?? "",
    limit: searchParams.get("limit") ?? "48",
  })

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid icon search query." },
      { status: 400 }
    )
  }

  const { q, limit } = parsed.data
  const result = q
    ? searchHugeiconsCatalog({ query: q, limit })
    : getCuratedDailyIcons()

  const payload: IconSearchResponse = {
    ok: true,
    query: q,
    totalCatalogCount: result.totalCatalogCount,
    icons: result.icons,
  }

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": q
        ? "public, max-age=3600, stale-while-revalidate=86400"
        : "public, max-age=86400, stale-while-revalidate=604800",
    },
  })
}
