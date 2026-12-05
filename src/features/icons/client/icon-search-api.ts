"use client";

import type { IconSearchResponse } from "@/icons/lib/types";

export async function fetchHugeiconsSearch(params: {
  query: string;
  signal?: AbortSignal;
}): Promise<IconSearchResponse | null> {
  const searchParams = new URLSearchParams();
  if (params.query.trim()) {
    searchParams.set("q", params.query.trim());
    searchParams.set("limit", "48");
  }

  const queryString = searchParams.toString();
  const endpoint = queryString
    ? `/api/icons/search?${queryString}`
    : "/api/icons/search";

  const response = await fetch(endpoint, { signal: params.signal });
  if (!response.ok) {
    return null;
  }

  return (await response.json()) as IconSearchResponse;
}
