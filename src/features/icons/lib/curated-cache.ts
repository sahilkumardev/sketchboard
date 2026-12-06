import { get, set } from "idb-keyval";

import type { CatalogIconItem } from "@/icons/lib/types";

const CURATED_ICONS_CACHE_KEY = "sketchboard:hugeicons-curated:v1";

interface CachedCuratedIconsRecord {
  totalCatalogCount: number;
  icons: CatalogIconItem[];
  cachedAt: number;
}

export async function readCachedCuratedIcons(): Promise<CachedCuratedIconsRecord | null> {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const stored = await get<unknown>(CURATED_ICONS_CACHE_KEY);
    if (
      typeof stored !== "object" ||
      stored === null ||
      !("icons" in stored) ||
      !Array.isArray(stored.icons)
    ) {
      return null;
    }
    return stored as CachedCuratedIconsRecord;
  } catch {
    return null;
  }
}

export async function writeCachedCuratedIcons(params: {
  totalCatalogCount: number;
  icons: CatalogIconItem[];
}): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const record: CachedCuratedIconsRecord = {
      totalCatalogCount: params.totalCatalogCount,
      icons: params.icons,
      cachedAt: Date.now(),
    };
    await set(CURATED_ICONS_CACHE_KEY, record);
  } catch {
    // Ignore restricted browser storage contexts.
  }
}
