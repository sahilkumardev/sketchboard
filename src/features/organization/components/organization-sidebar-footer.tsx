import { UserIcon } from "@hugeicons/core-free-icons";

import { EntityAvatar } from "@/components/ui/avatar";
import type { OrganizationMemberUser } from "@/organization/lib/organization-cache";

interface OrganizationSidebarFooterProps {
  user: OrganizationMemberUser;
}

export function OrganizationSidebarFooter({
  user,
}: OrganizationSidebarFooterProps) {
  return (
    <div
      data-slot="organization-sidebar-footer"
      className="flex min-w-0 items-center gap-2.5 rounded-xl px-2 py-1.5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
    >
      <EntityAvatar
        src={user.image}
        name={user.name}
        fallbackText={user.email}
        fallbackIcon={UserIcon}
        shape="circle"
        size="sm"
      />

      <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
        <p className="truncate text-sm font-medium leading-snug text-sidebar-foreground">
          {user.name}
        </p>
        <p className="truncate text-xs leading-snug text-muted-foreground">
          <bdi>{user.email}</bdi>
        </p>
      </div>
    </div>
  );
}
