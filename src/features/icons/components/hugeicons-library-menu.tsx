"use client"

import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types"
import {
  Cancel01Icon,
  Layers01Icon,
  Loading03Icon,
  Search01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"
import { useCallback, useEffect, useId, useRef, useState } from "react"

import { Icon } from "@/components/ui/icons"
import { fetchHugeiconsSearch } from "@/features/icons/client/icon-search-api"
import {
  readCachedCuratedIcons,
  writeCachedCuratedIcons,
} from "@/features/icons/lib/curated-cache"
import {
  insertHugeiconIntoExcalidraw,
  recolorSelectedHugeicons,
} from "@/features/icons/lib/insert-into-excalidraw"
import {
  type CatalogIconItem,
  ICON_COLOR_SWATCHES,
  type IconColorOptionId,
  type IconNodeTuple,
  resolveIconStrokeColor,
} from "@/features/icons/lib/types"
import type { BoardMode } from "@/features/workspace/lib/types"
import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction"
import { cn } from "@/lib/utils"

interface HugeiconsLibraryMenuProps {
  boardMode: BoardMode
  getExcalidrawApi: () => ExcalidrawImperativeAPI | null
}

function IconNodePreview({
  nodes,
  color,
}: {
  nodes: readonly IconNodeTuple[]
  color: string
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke={color}
      style={{ color }}
      className="shrink-0"
    >
      {nodes.map(([tag, attrs], index) => {
        const elementKey =
          typeof attrs.key === "string" || typeof attrs.key === "number"
            ? String(attrs.key)
            : `${tag}-${index}`
        const {
          key: _ignoredKey,
          stroke: rawStroke,
          fill: rawFill,
          ...restProps
        } = attrs

        const resolvedStroke =
          rawStroke === "none"
            ? "none"
            : rawStroke !== undefined
              ? color
              : undefined
        const resolvedFill =
          rawFill === "none"
            ? "none"
            : rawFill !== undefined
              ? color
              : undefined

        const normalizedProps = {
          ...restProps,
          ...(resolvedStroke !== undefined ? { stroke: resolvedStroke } : {}),
          ...(resolvedFill !== undefined ? { fill: resolvedFill } : {}),
          strokeWidth: 1.75,
        }

        switch (tag) {
          case "path":
            return <path key={elementKey} {...normalizedProps} />
          case "circle":
            return <circle key={elementKey} {...normalizedProps} />
          case "rect":
            return <rect key={elementKey} {...normalizedProps} />
          case "line":
            return <line key={elementKey} {...normalizedProps} />
          case "polyline":
            return <polyline key={elementKey} {...normalizedProps} />
          case "polygon":
            return <polygon key={elementKey} {...normalizedProps} />
          case "ellipse":
            return <ellipse key={elementKey} {...normalizedProps} />
          default:
            return null
        }
      })}
    </svg>
  )
}
export function HugeiconsLibraryMenu({
  boardMode,
  getExcalidrawApi,
}: HugeiconsLibraryMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedColorId, setSelectedColorId] =
    useState<IconColorOptionId>("auto")
  const [curatedIcons, setCuratedIcons] = useState<CatalogIconItem[]>([])
  const [displayedIcons, setDisplayedIcons] = useState<CatalogIconItem[]>([])
  const [totalCatalogCount, setTotalCatalogCount] = useState<number>(0)
  const [isLoading, setIsLoading] = useState(false)
  const [lastInsertedLabel, setLastInsertedLabel] = useState<string | null>(
    null
  )

  const containerRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const insertedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const popoverId = useId()
  const searchInputId = useId()

  const closeMenu = useCallback(() => setIsOpen(false), [])
  useDismissOnOutsideInteraction(containerRef, isOpen, closeMenu)

  const resolvedStrokeColor = resolveIconStrokeColor(selectedColorId, boardMode)

  useEffect(() => {
    return () => {
      if (insertedTimerRef.current !== null) {
        clearTimeout(insertedTimerRef.current)
      }
    }
  }, [])

  // Focus search input cleanly when popover opens
  useEffect(() => {
    if (!isOpen) {
      return
    }
    const frameId = requestAnimationFrame(() => {
      searchInputRef.current?.focus()
    })
    return () => cancelAnimationFrame(frameId)
  }, [isOpen])

  // Load 36 curated daily-used icons on first open (IndexedDB first, then refresh)
  useEffect(() => {
    if (!isOpen || curatedIcons.length > 0) {
      return
    }

    const abortController = new AbortController()
    let isCancelled = false

    async function loadCuratedDailyIcons() {
      const cached = await readCachedCuratedIcons()
      if (!isCancelled && cached && cached.icons.length > 0) {
        setCuratedIcons(cached.icons)
        setTotalCatalogCount(cached.totalCatalogCount)
        if (!searchQuery.trim()) {
          setDisplayedIcons(cached.icons)
        }
        return
      }

      setIsLoading(true)
      try {
        const result = await fetchHugeiconsSearch({
          query: "",
          signal: abortController.signal,
        })
        if (!isCancelled && result) {
          setCuratedIcons(result.icons)
          setTotalCatalogCount(result.totalCatalogCount)
          if (!searchQuery.trim()) {
            setDisplayedIcons(result.icons)
          }
          void writeCachedCuratedIcons({
            totalCatalogCount: result.totalCatalogCount,
            icons: result.icons,
          })
        }
      } catch {
        // Offline or aborted; keep empty/cached state cleanly.
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    void loadCuratedDailyIcons()

    return () => {
      isCancelled = true
      abortController.abort()
    }
  }, [curatedIcons.length, isOpen, searchQuery])

  // Debounced full-catalog search when typing, instant curated reset when cleared
  useEffect(() => {
    if (!isOpen) {
      return
    }

    const trimmedQuery = searchQuery.trim()
    if (!trimmedQuery) {
      setDisplayedIcons(curatedIcons)
      setIsLoading(false)
      return
    }

    const normalized = trimmedQuery.toLowerCase()
    const localCuratedMatches = curatedIcons.filter((icon) =>
      `${icon.label} ${icon.category} ${icon.id}`
        .toLowerCase()
        .includes(normalized)
    )
    setDisplayedIcons(localCuratedMatches)

    const abortController = new AbortController()
    let isCancelled = false

    const debounceTimer = setTimeout(() => {
      setIsLoading(true)
      void fetchHugeiconsSearch({
        query: trimmedQuery,
        signal: abortController.signal,
      })
        .then((result) => {
          if (!isCancelled && result) {
            setDisplayedIcons(result.icons)
            setTotalCatalogCount(result.totalCatalogCount)
          }
        })
        .catch(() => {
          // Offline fallback: keep localCuratedMatches visible.
        })
        .finally(() => {
          if (!isCancelled) {
            setIsLoading(false)
          }
        })
    }, 200)

    return () => {
      isCancelled = true
      clearTimeout(debounceTimer)
      abortController.abort()
    }
  }, [curatedIcons, isOpen, searchQuery])

  function handleInsertIcon(icon: CatalogIconItem) {
    const api = getExcalidrawApi()
    if (!api) {
      return
    }

    insertHugeiconIntoExcalidraw({
      api,
      icon,
      hexColor: resolvedStrokeColor,
    })

    setLastInsertedLabel(icon.label)
    if (insertedTimerRef.current !== null) {
      clearTimeout(insertedTimerRef.current)
    }
    insertedTimerRef.current = setTimeout(() => {
      setLastInsertedLabel(null)
    }, 1400)
  }

  function handleSelectColorSwatch(swatchId: IconColorOptionId) {
    setSelectedColorId(swatchId)
    const api = getExcalidrawApi()
    if (!api) {
      return
    }

    const nextHex = resolveIconStrokeColor(swatchId, boardMode)
    const recoloredCount = recolorSelectedHugeicons({ api, hexColor: nextHex })
    if (recoloredCount > 0) {
      setLastInsertedLabel(
        recoloredCount === 1 ? "icon color" : `${recoloredCount} icons`
      )
      if (insertedTimerRef.current !== null) {
        clearTimeout(insertedTimerRef.current)
      }
      insertedTimerRef.current = setTimeout(() => {
        setLastInsertedLabel(null)
      }, 1400)
    }
  }
  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Icons library"
        title="Icons library"
        aria-expanded={isOpen}
        aria-controls={popoverId}
        onClick={() => setIsOpen((currentlyOpen) => !currentlyOpen)}
        className="sketchspace-excalidraw-trigger"
      >
        <Icon
          icon={isOpen ? Cancel01Icon : Layers01Icon}
          size={16}
          strokeWidth={1.75}
        />
      </button>

      {isOpen ? (
        <div
          id={popoverId}
          role="dialog"
          aria-label="Hugeicons library"
          className="sketchspace-excalidraw-popover sketchspace-icon-library-popover"
        >
          <div className="space-y-3 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="sketchspace-excalidraw-label mb-0">
                Icons Library
              </span>
              <span className="text-[10px] font-medium tabular-nums opacity-65">
                {searchQuery.trim()
                  ? `${displayedIcons.length} results`
                  : `${curatedIcons.length} daily`}
              </span>
            </div>

            <div className="relative">
              <label htmlFor={searchInputId} className="sr-only">
                Search icons
              </label>
              <Icon
                icon={isLoading ? Loading03Icon : Search01Icon}
                size={13}
                strokeWidth={1.75}
                className={cn(
                  "pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 opacity-60",
                  isLoading && "animate-spin"
                )}
              />
              <input
                ref={searchInputRef}
                id={searchInputId}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={
                  totalCatalogCount > 0
                    ? `Search ${totalCatalogCount.toLocaleString()}+ icons...`
                    : "Search all icons..."
                }
                className="sketchspace-icon-search-input"
              />
            </div>

            <fieldset>
              <legend className="sketchspace-excalidraw-label">
                Icon Color
              </legend>
              <div className="flex items-center gap-1.5">
                {ICON_COLOR_SWATCHES.map((swatch) => {
                  const isSelected = selectedColorId === swatch.id
                  const dotHex = resolveIconStrokeColor(swatch.id, boardMode)
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      title={swatch.label}
                      aria-label={swatch.label}
                      aria-pressed={isSelected}
                      data-active={isSelected ? "true" : "false"}
                      onClick={() => handleSelectColorSwatch(swatch.id)}
                      className="sketchspace-icon-swatch-btn"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: dotHex }}
                        className="size-3.5 rounded-full border border-black/20"
                      />
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="sketchspace-icon-grid-scroll">
              {displayedIcons.length > 0 ? (
                <div className="grid grid-cols-6 gap-1">
                  {displayedIcons.map((icon) => (
                    <button
                      key={icon.id}
                      type="button"
                      title={icon.label}
                      aria-label={`Insert ${icon.label} icon`}
                      onClick={() => handleInsertIcon(icon)}
                      className="sketchspace-icon-tile"
                    >
                      <IconNodePreview
                        nodes={icon.nodes}
                        color={resolvedStrokeColor}
                      />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex h-28 items-center justify-center text-center text-[11px] opacity-65">
                  {isLoading
                    ? "Searching icons..."
                    : "No matching icons found."}
                </div>
              )}
            </div>
          </div>

          <div className="sketchspace-excalidraw-footer flex items-center justify-between px-3 py-2 text-[11px]">
            <output className="inline-flex items-center gap-1.5">
              {lastInsertedLabel ? (
                <>
                  <Icon
                    icon={Tick02Icon}
                    size={12}
                    strokeWidth={2}
                    className="text-emerald-600"
                  />
                  <span>Added {lastInsertedLabel}</span>
                </>
              ) : (
                <span className="opacity-65">Click an icon to add</span>
              )}
            </output>
            <span className="text-[10px] uppercase tracking-wider opacity-55">
              SVG
            </span>
          </div>
        </div>
      ) : null}
    </div>
  )
}
