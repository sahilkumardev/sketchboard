import "server-only"

import * as HugeiconsCore from "@hugeicons/core-free-icons"

import type { CatalogIconItem, IconNodeTuple } from "@/features/icons/lib/types"

interface IndexedCatalogEntry {
  item: CatalogIconItem
  searchTokens: string
  normalizedName: string
}

interface CuratedIconSpec {
  preferredExports: readonly string[]
  fallbackTerms: readonly string[]
  label: string
  category: string
}

// 36 daily-used diagram, workflow, and product icons loaded by default
const CURATED_DAILY_ICON_SPECS: readonly CuratedIconSpec[] = [
  {
    preferredExports: ["Home01Icon", "Home02Icon"],
    fallbackTerms: ["home"],
    label: "Home",
    category: "Core",
  },
  {
    preferredExports: ["UserIcon", "User02Icon"],
    fallbackTerms: ["user"],
    label: "User",
    category: "People",
  },
  {
    preferredExports: ["UserGroupIcon", "UserMultipleIcon"],
    fallbackTerms: ["user group"],
    label: "Team",
    category: "People",
  },
  {
    preferredExports: ["Search01Icon", "Search02Icon"],
    fallbackTerms: ["search"],
    label: "Search",
    category: "Core",
  },
  {
    preferredExports: ["Settings01Icon", "Settings02Icon"],
    fallbackTerms: ["settings"],
    label: "Settings",
    category: "Core",
  },
  {
    preferredExports: ["Tick02Icon", "CheckmarkCircle01Icon"],
    fallbackTerms: ["tick", "checkmark"],
    label: "Check",
    category: "Status",
  },
  {
    preferredExports: ["Alert02Icon", "AlertCircleIcon"],
    fallbackTerms: ["alert"],
    label: "Alert",
    category: "Status",
  },
  {
    preferredExports: ["InformationCircleIcon", "HelpCircleIcon"],
    fallbackTerms: ["information"],
    label: "Info",
    category: "Status",
  },
  {
    preferredExports: ["StarIcon", "StarCircleIcon"],
    fallbackTerms: ["star"],
    label: "Star",
    category: "Core",
  },
  {
    preferredExports: ["FavouriteIcon", "HeartCheckIcon"],
    fallbackTerms: ["favourite", "heart"],
    label: "Heart",
    category: "Core",
  },
  {
    preferredExports: ["Bookmark01Icon", "Bookmark02Icon"],
    fallbackTerms: ["bookmark"],
    label: "Bookmark",
    category: "Core",
  },
  {
    preferredExports: ["Mail01Icon", "Mail02Icon"],
    fallbackTerms: ["mail"],
    label: "Mail",
    category: "Comm",
  },
  {
    preferredExports: ["Message01Icon", "Comment01Icon"],
    fallbackTerms: ["message", "chat"],
    label: "Message",
    category: "Comm",
  },
  {
    preferredExports: ["Notification01Icon", "Notification02Icon"],
    fallbackTerms: ["notification"],
    label: "Bell",
    category: "Comm",
  },
  {
    preferredExports: ["Calendar01Icon", "Calendar03Icon"],
    fallbackTerms: ["calendar"],
    label: "Calendar",
    category: "Work",
  },
  {
    preferredExports: ["Clock01Icon", "Time01Icon"],
    fallbackTerms: ["clock"],
    label: "Clock",
    category: "Work",
  },
  {
    preferredExports: ["Folder01Icon", "Folder02Icon"],
    fallbackTerms: ["folder"],
    label: "Folder",
    category: "Files",
  },
  {
    preferredExports: ["File01Icon", "File02Icon"],
    fallbackTerms: ["file"],
    label: "File",
    category: "Files",
  },
  {
    preferredExports: ["CloudIcon", "CloudUploadIcon"],
    fallbackTerms: ["cloud"],
    label: "Cloud",
    category: "Tech",
  },
  {
    preferredExports: ["Database01Icon", "DatabaseIcon"],
    fallbackTerms: ["database"],
    label: "Database",
    category: "Tech",
  },
  {
    preferredExports: ["ServerStack01Icon", "HardDriveIcon"],
    fallbackTerms: ["server", "drive"],
    label: "Server",
    category: "Tech",
  },
  {
    preferredExports: ["SourceCodeIcon", "CodeIcon"],
    fallbackTerms: ["code"],
    label: "Code",
    category: "Tech",
  },
  {
    preferredExports: ["CommandLineIcon", "ComputerTerminal01Icon"],
    fallbackTerms: ["terminal", "command"],
    label: "Terminal",
    category: "Tech",
  },
  {
    preferredExports: ["Globe02Icon", "GlobeIcon"],
    fallbackTerms: ["globe"],
    label: "Web",
    category: "Tech",
  },
  {
    preferredExports: ["SquareLock01Icon", "LockIcon"],
    fallbackTerms: ["lock"],
    label: "Lock",
    category: "Security",
  },
  {
    preferredExports: ["Shield01Icon", "SecurityCheckIcon"],
    fallbackTerms: ["shield", "security"],
    label: "Shield",
    category: "Security",
  },
  {
    preferredExports: ["Key01Icon", "Key02Icon"],
    fallbackTerms: ["key"],
    label: "Key",
    category: "Security",
  },
  {
    preferredExports: ["Link01Icon", "Link02Icon"],
    fallbackTerms: ["link"],
    label: "Link",
    category: "Core",
  },
  {
    preferredExports: ["LaptopIcon", "ComputerIcon"],
    fallbackTerms: ["laptop", "computer"],
    label: "Laptop",
    category: "Devices",
  },
  {
    preferredExports: ["SmartPhone01Icon", "SmartphoneWifiIcon"],
    fallbackTerms: ["smartphone", "phone"],
    label: "Mobile",
    category: "Devices",
  },
  {
    preferredExports: ["Image01Icon", "Image02Icon"],
    fallbackTerms: ["image"],
    label: "Image",
    category: "Media",
  },
  {
    preferredExports: ["PlayCircleIcon", "Video01Icon"],
    fallbackTerms: ["play", "video"],
    label: "Video",
    category: "Media",
  },
  {
    preferredExports: ["Analytics01Icon", "ChartLineData01Icon"],
    fallbackTerms: ["analytics", "chart"],
    label: "Chart",
    category: "Work",
  },
  {
    preferredExports: ["Layers01Icon", "Layers02Icon"],
    fallbackTerms: ["layers"],
    label: "Layers",
    category: "Design",
  },
  {
    preferredExports: ["Idea01Icon", "BulbIcon"],
    fallbackTerms: ["idea", "bulb"],
    label: "Idea",
    category: "Work",
  },
  {
    preferredExports: ["Rocket01Icon", "RocketIcon"],
    fallbackTerms: ["rocket"],
    label: "Launch",
    category: "Work",
  },
]

let cachedIndex: {
  allEntries: IndexedCatalogEntry[]
  curatedIcons: CatalogIconItem[]
} | null = null

function isIconNodeList(value: unknown): value is readonly IconNodeTuple[] {
  if (!Array.isArray(value) || value.length === 0) {
    return false
  }
  const first = value[0]
  return (
    Array.isArray(first) &&
    first.length === 2 &&
    typeof first[0] === "string" &&
    typeof first[1] === "object" &&
    first[1] !== null
  )
}

function formatExportNameToLabel(exportName: string): string {
  return exportName
    .replace(/Icon$/, "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/([a-zA-Z])(\d+)/g, "$1 $2")
    .replace(/\s+0?\d+$/, "")
    .trim()
}

function buildCatalogIndex() {
  if (cachedIndex) {
    return cachedIndex
  }

  const allEntries: IndexedCatalogEntry[] = []
  const byExportName = new Map<string, IndexedCatalogEntry>()

  for (const [exportName, exportValue] of Object.entries(HugeiconsCore)) {
    if (!exportName.endsWith("Icon") || !isIconNodeList(exportValue)) {
      continue
    }

    const readableLabel = formatExportNameToLabel(exportName)
    const normalizedName = readableLabel.toLowerCase()
    const entry: IndexedCatalogEntry = {
      item: {
        id: exportName,
        label: readableLabel,
        category: "Hugeicons",
        nodes: exportValue,
      },
      normalizedName,
      searchTokens: `${normalizedName} ${exportName.toLowerCase()}`,
    }

    allEntries.push(entry)
    byExportName.set(exportName, entry)
  }

  const curatedIcons: CatalogIconItem[] = []
  const usedIds = new Set<string>()

  for (const spec of CURATED_DAILY_ICON_SPECS) {
    let matchedEntry: IndexedCatalogEntry | undefined

    for (const candidateName of spec.preferredExports) {
      const exact = byExportName.get(candidateName)
      if (exact && !usedIds.has(exact.item.id)) {
        matchedEntry = exact
        break
      }
    }

    if (!matchedEntry) {
      for (const term of spec.fallbackTerms) {
        const fallback = allEntries.find(
          (entry) =>
            !usedIds.has(entry.item.id) && entry.normalizedName.includes(term)
        )
        if (fallback) {
          matchedEntry = fallback
          break
        }
      }
    }

    if (matchedEntry) {
      usedIds.add(matchedEntry.item.id)
      curatedIcons.push({
        id: matchedEntry.item.id,
        label: spec.label,
        category: spec.category,
        nodes: matchedEntry.item.nodes,
      })
    }
  }

  cachedIndex = { allEntries, curatedIcons }
  return cachedIndex
}

export function getCuratedDailyIcons(): {
  totalCatalogCount: number
  icons: CatalogIconItem[]
} {
  const { allEntries, curatedIcons } = buildCatalogIndex()
  return {
    totalCatalogCount: allEntries.length,
    icons: curatedIcons,
  }
}

export function searchHugeiconsCatalog(params: {
  query: string
  limit: number
}): {
  totalCatalogCount: number
  icons: CatalogIconItem[]
} {
  const { allEntries, curatedIcons } = buildCatalogIndex()
  const normalizedQuery = params.query.trim().toLowerCase()

  if (!normalizedQuery) {
    return {
      totalCatalogCount: allEntries.length,
      icons: curatedIcons,
    }
  }

  const queryTerms = normalizedQuery.split(/\s+/).filter(Boolean)
  const exactMatches: CatalogIconItem[] = []
  const prefixMatches: CatalogIconItem[] = []
  const substringMatches: CatalogIconItem[] = []

  for (const entry of allEntries) {
    const matchesAllTerms = queryTerms.every((term) =>
      entry.searchTokens.includes(term)
    )
    if (!matchesAllTerms) {
      continue
    }

    if (entry.normalizedName === normalizedQuery) {
      exactMatches.push(entry.item)
    } else if (entry.normalizedName.startsWith(normalizedQuery)) {
      prefixMatches.push(entry.item)
    } else {
      substringMatches.push(entry.item)
    }
  }

  return {
    totalCatalogCount: allEntries.length,
    icons: [...exactMatches, ...prefixMatches, ...substringMatches].slice(
      0,
      params.limit
    ),
  }
}
