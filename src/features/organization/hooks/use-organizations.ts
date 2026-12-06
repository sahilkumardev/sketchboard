"use client";

import {
  type ClientActiveOrganization,
  type ClientOrganization,
  organization,
  workspaceQueryKeys,
} from "@/auth/lib/auth-client";
import {
  fetchActiveOrganization,
  useSyncedOrganizationQuery,
} from "@/organization/lib/organization-cache";

function buildOrganizationsSignature(
  items?: ClientOrganization[],
): string | null {
  return (
    items
      ?.map((item) => `${item.id}:${item.name}:${item.slug}:${item.logo ?? ""}`)
      .join("|") ?? null
  );
}

function buildActiveOrganizationSignature(
  item?: ClientActiveOrganization | null,
): string | null {
  if (item === undefined) {
    return null;
  }

  if (!item) {
    return "__none__";
  }

  const membersSummary =
    item.members?.map((member) => `${member.id}:${member.role}`).join(",") ??
    "";

  return `${item.id}:${item.name}:${item.slug}:${item.logo ?? ""}:${membersSummary}`;
}

export function useOrganizations(initialData?: ClientOrganization[]) {
  return useSyncedOrganizationQuery(
    workspaceQueryKeys.organizations(),
    async () => {
      const response = await organization.list();
      if (response.error) {
        throw new Error(
          response.error.message ?? "Unable to load organizations.",
        );
      }

      return response.data ?? [];
    },
    initialData,
    buildOrganizationsSignature(initialData),
  );
}

export function useActiveOrganization(
  initialData?: ClientActiveOrganization | null,
) {
  return useSyncedOrganizationQuery(
    workspaceQueryKeys.activeOrganization(),
    fetchActiveOrganization,
    initialData,
    buildActiveOrganizationSignature(initialData),
  );
}
