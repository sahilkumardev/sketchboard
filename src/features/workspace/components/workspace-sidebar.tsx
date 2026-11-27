"use client";

import {
  Add01Icon,
  ArrowDown01Icon,
  Clock01Icon,
  Delete02Icon,
  Layers01Icon,
  StarIcon,
  Tick02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { useCallback, useRef, useState } from "react";

import { BetaBadge, FeatureGate } from "@/components/feature-gate";
import { Icon, type IconType } from "@/components/ui/icons";
import {
  ACTIVE_BOARD_LIMIT,
  KEYBOARD_FOCUS_OUTLINE,
} from "@/features/workspace/lib/constants";
import type {
  NavSection,
  WorkspaceOrganizationSummary,
  WorkspaceUserSummary,
} from "@/features/workspace/lib/types";
import { useDismissOnOutsideInteraction } from "@/hooks/use-dismiss-on-outside-interaction";
import { type FeatureKey, isFeatureEnabled } from "@/lib/feature-flags";
import { cn } from "@/lib/utils";

interface SidebarNavItem {
  id: NavSection;
  label: string;
  icon: IconType;
  feature: FeatureKey;
}

const SIDEBAR_NAV_ITEMS: readonly SidebarNavItem[] = [
  { id: "all", label: "All Boards", icon: Layers01Icon, feature: "allBoards" },
  { id: "recent", label: "Recent", icon: Clock01Icon, feature: "recentBoards" },
  { id: "trash", label: "Trash", icon: Delete02Icon, feature: "trashBoards" },
  {
    id: "shared",
    label: "Shared",
    icon: UserGroupIcon,
    feature: "sharedBoards",
  },
  { id: "starred", label: "Starred", icon: StarIcon, feature: "starredBoards" },
];

const ENABLED_SIDEBAR_NAV_ITEMS = SIDEBAR_NAV_ITEMS.filter((item) =>
  isFeatureEnabled(item.feature),
);

function OrganizationSwitcher({
  activeOrganization,
  organizations,
  disabled,
  onSwitch,
}: {
  activeOrganization: WorkspaceOrganizationSummary;
  organizations: readonly WorkspaceOrganizationSummary[];
  disabled: boolean;
  onSwitch: (organizationId: string) => void;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useDismissOnOutsideInteraction(containerRef, isMenuOpen, closeMenu);

  const canSwitchOrganizations = organizations.length > 1 && !disabled;
  const memberCountLabel =
    activeOrganization.memberCount === 1 ? "member" : "members";

  return (
    <div
      ref={containerRef}
      className="relative border-b border-sidebar-border p-3"
    >
      <button
        type="button"
        aria-expanded={isMenuOpen}
        aria-haspopup="menu"
        disabled={!canSwitchOrganizations}
        onClick={() => setIsMenuOpen((currentlyOpen) => !currentlyOpen)}
        className={cn(
          "flex w-full items-center justify-between px-2 py-1.5 text-left transition-colors hover:bg-sidebar-accent disabled:hover:bg-transparent",
          KEYBOARD_FOCUS_OUTLINE,
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex size-7 shrink-0 items-center justify-center bg-primary text-xs font-bold text-primary-foreground">
            {activeOrganization.initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight">
              {activeOrganization.name}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {activeOrganization.memberCount} {memberCountLabel}
            </p>
          </div>
        </div>
        {organizations.length > 1 ? (
          <Icon
            icon={ArrowDown01Icon}
            size={16}
            strokeWidth={1.75}
            className="shrink-0 text-muted-foreground"
          />
        ) : null}
      </button>

      {isMenuOpen ? (
        <div
          role="menu"
          className="absolute left-3 right-3 top-15 z-50 border border-border bg-popover py-1 shadow-lg"
        >
          <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Switch workspace
          </div>
          {organizations.map((organization) => (
            <button
              key={organization.id}
              type="button"
              role="menuitem"
              onClick={() => {
                closeMenu();
                onSwitch(organization.id);
              }}
              className={cn(
                "flex w-full items-center justify-between px-3 py-2 text-left text-xs transition-colors hover:bg-accent",
                KEYBOARD_FOCUS_OUTLINE,
              )}
            >
              <span className="truncate font-medium">{organization.name}</span>
              {organization.id === activeOrganization.id ? (
                <Icon
                  icon={Tick02Icon}
                  size={14}
                  strokeWidth={2}
                  className="text-primary"
                />
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

interface WorkspaceSidebarProps {
  user: WorkspaceUserSummary;
  activeOrganization: WorkspaceOrganizationSummary;
  organizations: readonly WorkspaceOrganizationSummary[];
  activeSection: NavSection;
  boardCounts: Partial<Record<NavSection, number>>;
  isMobileOpen: boolean;
  isBusy: boolean;
  canCreateBoard: boolean;
  onSelectSection: (section: NavSection) => void;
  onCreateBoard: () => void;
  onSwitchOrganization: (organizationId: string) => void;
  onCloseMobile: () => void;
}

export function WorkspaceSidebar({
  user,
  activeOrganization,
  organizations,
  activeSection,
  boardCounts,
  isMobileOpen,
  isBusy,
  canCreateBoard,
  onSelectSection,
  onCreateBoard,
  onSwitchOrganization,
  onCloseMobile,
}: WorkspaceSidebarProps) {
  const activeBoardsUsed = boardCounts.all ?? 0;
  const quotaPercentage = Math.min(
    100,
    (activeBoardsUsed / ACTIVE_BOARD_LIMIT) * 100,
  );

  return (
    <>
      {isMobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onCloseMobile}
          className={cn(
            "fixed inset-0 z-30 bg-foreground/30 lg:hidden",
            KEYBOARD_FOCUS_OUTLINE,
          )}
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-transform duration-200 lg:static lg:translate-x-0",
          isMobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <OrganizationSwitcher
          activeOrganization={activeOrganization}
          organizations={organizations}
          disabled={isBusy}
          onSwitch={onSwitchOrganization}
        />

        <div className="p-3">
          <button
            type="button"
            disabled={!canCreateBoard || isBusy}
            title={canCreateBoard ? undefined : "Board limit reached"}
            onClick={onCreateBoard}
            className={cn(
              "flex w-full items-center justify-center gap-2 bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50",
              KEYBOARD_FOCUS_OUTLINE,
            )}
          >
            <Icon icon={Add01Icon} size={16} strokeWidth={2} />
            New Sketchboard
          </button>
        </div>

        <nav
          aria-label="Workspace navigation"
          className="flex-1 overflow-y-auto px-3 pb-4"
        >
          <div className="space-y-0.5">
            {ENABLED_SIDEBAR_NAV_ITEMS.map((item) => {
              const isSelected = activeSection === item.id;
              const sectionCount = boardCounts[item.id];

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isSelected ? "page" : undefined}
                  onClick={() => onSelectSection(item.id)}
                  className={cn(
                    "flex w-full items-center justify-between px-2.5 py-2 text-xs font-medium transition-colors",
                    isSelected
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    KEYBOARD_FOCUS_OUTLINE,
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon icon={item.icon} size={16} strokeWidth={1.75} />
                    {item.label}
                  </span>
                  {sectionCount === undefined ? (
                    <BetaBadge feature={item.feature} />
                  ) : (
                    <span className="text-[11px] tabular-nums opacity-75">
                      {sectionCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <FeatureGate feature="boardCollections">
            <div className="mt-6 border border-dashed border-border p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Collections
                </span>
                <BetaBadge feature="boardCollections" />
              </div>
              <p className="mt-1.5 text-[11px] text-muted-foreground">
                Beta feature. Not available in production.
              </p>
            </div>
          </FeatureGate>
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <div className="mb-3 border border-border bg-paper p-2.5">
            <div className="mb-1.5 flex items-center justify-between text-[11px]">
              <span className="font-medium">Workspace Boards</span>
              <span className="tabular-nums text-muted-foreground">
                {activeBoardsUsed} / {ACTIVE_BOARD_LIMIT}
              </span>
            </div>
            <div className="h-1.5 w-full bg-border">
              <div
                className="h-full bg-foreground transition-all"
                style={{ width: `${quotaPercentage}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between px-1">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex size-7 shrink-0 items-center justify-center bg-foreground text-[11px] font-semibold text-background">
                {user.initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium leading-tight">
                  {user.name}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {user.roleLabel}
                </p>
              </div>
            </div>
            <span
              className="size-2 shrink-0 rounded-full bg-emerald-600"
              title="Connected"
            />
          </div>
        </div>
      </aside>
    </>
  );
}
