"use client";

import {
  Cancel01Icon,
  GridViewIcon,
  LeftToRightListBulletIcon,
  Menu01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";

import { Icon, type IconType } from "@/components/ui/icons";
import {
  useWorkspaceData,
  useWorkspaceUIStore,
} from "@/features/workspace/context/workspace-provider";
import {
  KEYBOARD_FOCUS_OUTLINE,
  SECTION_LABELS,
  SORT_OPTIONS,
} from "@/features/workspace/lib/constants";
import type { ViewMode } from "@/features/workspace/lib/types";
import { cn } from "@/lib/utils";

const VIEW_MODES: readonly { mode: ViewMode; label: string; icon: IconType }[] =
  [
    { mode: "grid", label: "Grid view", icon: GridViewIcon },
    { mode: "list", label: "List view", icon: LeftToRightListBulletIcon },
  ];

export function WorkspaceHeader() {
  const { activeOrganization } = useWorkspaceData();
  const activeSection = useWorkspaceUIStore((state) => state.activeSection);
  const searchQuery = useWorkspaceUIStore((state) => state.searchQuery);
  const sortBy = useWorkspaceUIStore((state) => state.sortBy);
  const viewMode = useWorkspaceUIStore((state) => state.viewMode);
  const setSearchQuery = useWorkspaceUIStore((state) => state.setSearchQuery);
  const setSortBy = useWorkspaceUIStore((state) => state.setSortBy);
  const setViewMode = useWorkspaceUIStore((state) => state.setViewMode);
  const openMobileNav = useWorkspaceUIStore((state) => state.openMobileNav);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-card px-4 lg:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={openMobileNav}
          aria-label="Open navigation menu"
          className={cn(
            "flex size-8 items-center justify-center border border-border text-foreground lg:hidden",
            KEYBOARD_FOCUS_OUTLINE,
          )}
        >
          <Icon icon={Menu01Icon} size={16} strokeWidth={1.75} />
        </button>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="hidden sm:inline">{activeOrganization.name}</span>
          <span className="hidden opacity-40 sm:inline">/</span>
          <h1 className="truncate text-sm font-semibold tracking-tight text-foreground">
            {SECTION_LABELS[activeSection]}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative hidden sm:block">
          <Icon
            icon={Search01Icon}
            size={14}
            strokeWidth={1.75}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            aria-label="Search boards"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search boards..."
            className={cn(
              "h-8 w-56 border border-border bg-paper pl-8 pr-7 text-xs text-foreground transition-colors placeholder:text-muted-foreground focus:border-ring focus:bg-card md:w-64",
              KEYBOARD_FOCUS_OUTLINE,
            )}
          />
          {searchQuery ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery("")}
              className={cn(
                "absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
                KEYBOARD_FOCUS_OUTLINE,
              )}
            >
              <Icon icon={Cancel01Icon} size={14} strokeWidth={1.75} />
            </button>
          ) : null}
        </div>

        <select
          value={sortBy}
          aria-label="Sort boards"
          onChange={(event) => {
            const matchedOption = SORT_OPTIONS.find(
              (option) => option.value === event.target.value,
            );
            if (matchedOption) {
              setSortBy(matchedOption.value);
            }
          }}
          className={cn(
            "h-8 border border-border bg-card px-2.5 text-xs text-foreground transition-colors focus:border-ring",
            KEYBOARD_FOCUS_OUTLINE,
          )}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <div className="flex h-8 border border-border bg-card">
          {VIEW_MODES.map(({ mode, label, icon }, index) => (
            <button
              key={mode}
              type="button"
              aria-label={label}
              aria-pressed={viewMode === mode}
              onClick={() => setViewMode(mode)}
              className={cn(
                "flex w-8 items-center justify-center transition-colors",
                index > 0 && "border-l border-border",
                viewMode === mode
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground",
                KEYBOARD_FOCUS_OUTLINE,
              )}
            >
              <Icon icon={icon} size={14} strokeWidth={1.75} />
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
