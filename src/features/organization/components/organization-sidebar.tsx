"use client";

import type * as React from "react";

import { SignOutButton } from "@/auth/components/sign-out-button";
import { ThemeSwitcher } from "@/components/theme-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { OrganizationSidebarFooter } from "@/organization/components/organization-sidebar-footer";
import { OrganizationSwitcher } from "@/organization/components/organization-switcher";
import type {
  OrganizationMemberUser,
  OrganizationWorkspace,
} from "@/organization/lib/organization-cache";

interface OrganizationSidebarProps
  extends React.ComponentProps<typeof Sidebar> {
  user: OrganizationMemberUser;
  workspace: OrganizationWorkspace;
  headerActions?: React.ReactNode;
  children?: React.ReactNode;
}

export function OrganizationSidebar({
  user,
  workspace,
  headerActions,
  children,
  ...props
}: OrganizationSidebarProps) {
  return (
    <Sidebar variant="sidebar" collapsible="none" {...props}>
      <SidebarHeader className="gap-2.5 p-3">
        <OrganizationSwitcher
          workspace={workspace}
          variant="sidebar"
          align="start"
        />
        {headerActions ? (
          <div className="space-y-2">{headerActions}</div>
        ) : null}
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent>{children}</SidebarContent>

      <SidebarSeparator />

      <SidebarFooter className="p-2.5">
        <ThemeSwitcher />
        <OrganizationSidebarFooter user={user} />
        <SignOutButton className="w-full" buttonClassName="w-full" />
      </SidebarFooter>
    </Sidebar>
  );
}
