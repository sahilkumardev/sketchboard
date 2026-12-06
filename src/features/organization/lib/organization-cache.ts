"use client";

import {
  type QueryClient,
  type QueryKey,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import * as React from "react";

import {
  type ClientActiveOrganization,
  type ClientOrganization,
  type ClientSession,
  organization,
  workspaceQueryKeys,
} from "@/auth/lib/auth-client";

export interface OrganizationMemberUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

export interface OrganizationWorkspace {
  organizations: ClientOrganization[];
  activeOrganization: ClientActiveOrganization | null;
  activeRole?: string | null;
}

export function useSyncedOrganizationQuery<T>(
  queryKey: QueryKey,
  queryFn: () => Promise<T>,
  initialData: T | undefined,
  signature: string | null,
) {
  const queryClient = useQueryClient();
  const lastSignatureRef = React.useRef<string | null>(
    initialData !== undefined ? signature : null,
  );

  React.useEffect(() => {
    if (
      initialData !== undefined &&
      signature !== null &&
      lastSignatureRef.current !== signature
    ) {
      queryClient.setQueryData(queryKey, initialData);
    }
    lastSignatureRef.current = signature;
  }, [initialData, queryClient, queryKey, signature]);

  return useQuery({
    queryKey,
    queryFn,
    ...(initialData !== undefined ? { initialData } : {}),
  });
}

export async function fetchActiveOrganization(): Promise<ClientActiveOrganization | null> {
  const response = await organization.getFullOrganization();
  if (response.error) {
    throw new Error(
      response.error.message ?? "Unable to load active organization.",
    );
  }

  return response.data ?? null;
}

export async function syncActiveOrganizationCache(
  queryClient: QueryClient,
  activeOrganizationId: string | null,
  activeOrganization: ClientActiveOrganization | null,
) {
  queryClient.setQueryData<ClientActiveOrganization | null>(
    workspaceQueryKeys.activeOrganization(),
    activeOrganization,
  );
  queryClient.setQueryData<ClientSession | null>(
    workspaceQueryKeys.session(),
    (previous) =>
      previous
        ? {
            ...previous,
            session: {
              ...previous.session,
              activeOrganizationId,
            },
          }
        : previous,
  );
  await queryClient.invalidateQueries({ queryKey: workspaceQueryKeys.all });
}

export function appendOrganizationToCache(
  queryClient: QueryClient,
  created: {
    id: string;
    name: string;
    slug: string;
    createdAt: Date;
    logo?: string | null;
    metadata?: unknown;
  },
) {
  queryClient.setQueryData<ClientOrganization[]>(
    workspaceQueryKeys.organizations(),
    (previous) => {
      const nextItem: ClientOrganization = {
        id: created.id,
        name: created.name,
        slug: created.slug,
        createdAt: created.createdAt,
        logo: created.logo ?? null,
        metadata: created.metadata,
      };

      if (!previous) {
        return [nextItem];
      }

      return previous.some((org) => org.id === nextItem.id)
        ? previous
        : [...previous, nextItem];
    },
  );
}
