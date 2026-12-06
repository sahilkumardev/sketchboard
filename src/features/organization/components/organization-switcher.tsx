"use client";

import {
  ArrowUpDownIcon,
  Building02Icon,
  Cancel01Icon,
  PlusSignIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { InlineAlert } from "@/components/ui/alert";
import { EntityAvatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLinkItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icon } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";
import {
  useActiveOrganization,
  useOrganizations,
} from "@/organization/hooks/use-organizations";
import { useSwitchOrganization } from "@/organization/hooks/use-switch-organization";
import type { OrganizationWorkspace } from "@/organization/lib/organization-cache";

interface OrganizationSwitcherProps {
  workspace?: OrganizationWorkspace;
  variant?: "default" | "sidebar";
  surface?: "card" | "paper";
  align?: "start" | "center" | "end";
  compact?: boolean;
  className?: string;
}

export function OrganizationSwitcher({
  workspace,
  variant = "default",
  surface = "card",
  align = "start",
  compact = false,
  className,
}: OrganizationSwitcherProps) {
  const pathname = usePathname();
  const { data: organizations = [] } = useOrganizations(
    workspace?.organizations,
  );
  const { data: activeOrganization } = useActiveOrganization(
    workspace?.activeOrganization,
  );
  const {
    mutate: switchOrganization,
    isSwitching,
    switchingOrganizationId,
    error,
    reset,
  } = useSwitchOrganization();

  const [announcement, setAnnouncement] = React.useState("");

  const activeId = activeOrganization?.id ?? "";
  const switchingOrg = organizations.find(
    (org) => org.id === switchingOrganizationId,
  );
  const isSidebarVariant = variant === "sidebar";

  const triggerLabel = switchingOrg
    ? `Switching to ${switchingOrg.name}…`
    : switchingOrganizationId === null
      ? "Clearing organization…"
      : (activeOrganization?.name ?? "Select organization");

  const triggerSubLabel = activeOrganization
    ? `@${activeOrganization.slug}`
    : organizations.length > 0
      ? `${organizations.length} available`
      : "Create one to start";

  function handleSelectOrganization(nextOrgId: string) {
    if (!nextOrgId || nextOrgId === activeId || isSwitching) {
      return;
    }

    const target = organizations.find((org) => org.id === nextOrgId);
    reset();
    if (target) {
      setAnnouncement(`Switching to ${target.name}…`);
    }

    switchOrganization(nextOrgId, {
      onSuccess: () => {
        if (target) {
          setAnnouncement(`Switched to ${target.name}.`);
        }
      },
      onError: () => {
        setAnnouncement("Unable to switch organization.");
      },
    });
  }

  function handleClearOrganization() {
    if (!activeOrganization || isSwitching) {
      return;
    }

    reset();
    setAnnouncement("Clearing active organization…");

    switchOrganization(null, {
      onSuccess: () => {
        setAnnouncement("Cleared active organization.");
      },
      onError: () => {
        setAnnouncement("Unable to clear active organization.");
      },
    });
  }

  return (
    <div className={cn("min-w-0", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={
            activeOrganization
              ? `Switch organization, active: ${activeOrganization.name}`
              : "Switch organization, none active"
          }
          className={cn(
            "group flex w-full min-w-0 cursor-pointer items-center gap-2.5 text-start",
            "[-webkit-tap-highlight-color:transparent]",
            "transition-[color,background-color,border-color,scale] duration-150 ease-out",
            "motion-safe:not-disabled:not-data-disabled:active:scale-[0.98] motion-reduce:transition-[color,background-color,border-color]",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
            "forced-colors:border-[ButtonText]",
            isSidebarVariant
              ? "min-h-12 rounded-xl border border-transparent px-2 py-1.5 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-popup-open:bg-sidebar-accent group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:min-h-8 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0!"
              : cn(
                  "border border-border hover:border-border-strong",
                  compact
                    ? "min-h-10 rounded-xl px-2.5 py-1.5"
                    : "min-h-11 rounded-xl px-3 py-2",
                  surface === "paper"
                    ? "bg-paper hover:bg-background"
                    : "bg-card hover:bg-paper",
                ),
          )}
        >
          <EntityAvatar
            src={activeOrganization?.logo}
            name={activeOrganization?.name}
            fallbackIcon={Building02Icon}
            shape="square"
            size="sm"
            active={Boolean(activeOrganization)}
          />

          <span
            className={cn(
              "min-w-0 flex-1",
              isSidebarVariant && "group-data-[collapsible=icon]:hidden",
            )}
          >
            <span className="block truncate text-sm font-medium text-foreground">
              {triggerLabel}
            </span>
            {!compact ? (
              <span className="block truncate font-mono text-xs text-muted-foreground">
                <bdi>{triggerSubLabel}</bdi>
              </span>
            ) : null}
          </span>

          <span
            className={cn(
              "shrink-0",
              isSidebarVariant && "group-data-[collapsible=icon]:hidden",
            )}
          >
            {isSwitching ? (
              <Spinner className="text-muted-foreground" />
            ) : (
              <Icon
                icon={ArrowUpDownIcon}
                size={16}
                strokeWidth={1.75}
                className="text-muted-foreground transition-colors duration-150 group-hover:text-foreground"
              />
            )}
          </span>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          side="bottom"
          align={align}
          sideOffset={8}
          className="w-(--anchor-width) min-w-64 max-w-[min(22rem,calc(100vw-1.5rem))]"
        >
          <DropdownMenuGroup>
            <DropdownMenuLabel>Organizations</DropdownMenuLabel>

            {organizations.length > 0 ? (
              <DropdownMenuRadioGroup
                value={activeId}
                onValueChange={(value) =>
                  handleSelectOrganization(String(value))
                }
                className="workspace-scroll max-h-64 space-y-0.5 overflow-y-auto overscroll-contain"
              >
                {organizations.map((org) => {
                  const isActive = org.id === activeId;

                  return (
                    <DropdownMenuRadioItem
                      key={org.id}
                      value={org.id}
                      label={org.name}
                      closeOnClick
                      disabled={isSwitching}
                    >
                      <EntityAvatar
                        src={org.logo}
                        name={org.name}
                        fallbackIcon={Building02Icon}
                        shape="square"
                        size="sm"
                        active={isActive}
                      />

                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-foreground">
                          {org.name}
                        </span>
                        <span className="block truncate font-mono text-xs text-muted-foreground">
                          <bdi>@{org.slug}</bdi>
                        </span>
                      </span>
                    </DropdownMenuRadioItem>
                  );
                })}
              </DropdownMenuRadioGroup>
            ) : (
              <p className="px-2.5 py-2.5 text-pretty text-xs leading-relaxed text-muted-foreground">
                No organizations yet. Create one to get started.
              </p>
            )}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          {pathname !== "/organization" ? (
            <DropdownMenuLinkItem
              closeOnClick
              render={<Link href="/organization" />}
            >
              <Icon
                icon={Building02Icon}
                size={16}
                strokeWidth={1.75}
                className="text-muted-foreground"
              />
              <span>Organization workspace</span>
            </DropdownMenuLinkItem>
          ) : null}

          {activeOrganization ? (
            <DropdownMenuItem
              disabled={isSwitching}
              onClick={handleClearOrganization}
            >
              <Icon
                icon={Cancel01Icon}
                size={16}
                strokeWidth={1.75}
                className="text-muted-foreground"
              />
              <span>Clear active organization</span>
            </DropdownMenuItem>
          ) : null}

          <DropdownMenuLinkItem
            closeOnClick
            render={<Link href="/create-organization" />}
          >
            <Icon
              icon={PlusSignIcon}
              size={16}
              strokeWidth={2}
              className="text-accent"
            />
            <span>Create organization</span>
          </DropdownMenuLinkItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <output className="sr-only">{announcement}</output>

      <InlineAlert message={error?.message} compact className="mt-2.5" />
    </div>
  );
}
