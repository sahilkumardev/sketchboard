"use client";

import {
  type QueryClient,
  type QueryKey,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import * as React from "react";

import type { AuthSocialProvider } from "@/auth/lib/auth";
import {
  type ClientActiveOrganization,
  type ClientOrganization,
  type ClientSession,
  organization,
  type SocialSignInInput,
  signIn,
  signOut,
} from "@/auth/lib/auth-client";
import {
  AUTH_ERROR_CALLBACK_URL,
  sanitizeCallbackURL,
} from "@/auth/lib/providers";

export interface WorkspaceSummary {
  organizations: ClientOrganization[];
  activeOrganization: ClientActiveOrganization | null;
  activeRole?: string | null;
}

export const workspaceKeys = {
  all: ["workspace"] as const,
  session: () => [...workspaceKeys.all, "session"] as const,
  organizations: () => [...workspaceKeys.all, "organizations"] as const,
  activeOrganization: () =>
    [...workspaceKeys.all, "active-organization"] as const,
};

function useSyncedWorkspaceQuery<T>(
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

async function syncWorkspaceAfterOrgChange(
  queryClient: QueryClient,
  activeOrganizationId: string | null,
  activeOrganization: ClientActiveOrganization | null,
) {
  queryClient.setQueryData<ClientActiveOrganization | null>(
    workspaceKeys.activeOrganization(),
    activeOrganization,
  );
  queryClient.setQueryData<ClientSession | null>(
    workspaceKeys.session(),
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
  await queryClient.invalidateQueries({ queryKey: workspaceKeys.all });
}

async function fetchFullOrganizationClient(): Promise<ClientActiveOrganization | null> {
  const response = await organization.getFullOrganization();
  if (response.error) {
    throw new Error(
      response.error.message ?? "Unable to load active organization.",
    );
  }

  return response.data ?? null;
}

export type SocialSignInVariables = Omit<
  SocialSignInInput,
  "provider" | "callbackURL" | "errorCallbackURL"
> & {
  provider: AuthSocialProvider;
  callbackURL?: string;
};

export function useSocialSignIn() {
  const mutation = useMutation({
    mutationFn: async ({
      provider,
      callbackURL,
      ...rest
    }: SocialSignInVariables) => {
      const response = await signIn.social({
        ...rest,
        provider,
        callbackURL: sanitizeCallbackURL(callbackURL),
        errorCallbackURL: AUTH_ERROR_CALLBACK_URL,
      });

      if (response.error) {
        throw new Error(
          response.error.message ?? "Unable to initiate social sign-in.",
        );
      }

      return response.data;
    },
  });

  const resetMutation = mutation.reset;

  React.useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        resetMutation();
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [resetMutation]);

  return {
    ...mutation,
    isRedirecting:
      mutation.isPending ||
      Boolean(mutation.data?.redirect && mutation.data?.url),
  };
}

export function useSignOut() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [isRefreshing, startTransition] = React.useTransition();

  const mutation = useMutation({
    mutationFn: async () => {
      const response = await signOut();
      if (response.error) {
        throw new Error(response.error.message ?? "Unable to sign out.");
      }

      return response.data;
    },
    onSuccess: async () => {
      queryClient.setQueryData(workspaceKeys.session(), null);
      queryClient.removeQueries({ queryKey: workspaceKeys.organizations() });
      queryClient.removeQueries({
        queryKey: workspaceKeys.activeOrganization(),
      });
      await queryClient.invalidateQueries({ queryKey: workspaceKeys.all });

      startTransition(() => {
        router.refresh();
      });
    },
  });

  return {
    ...mutation,
    isSigningOut: mutation.isPending || isRefreshing,
  };
}

export function useWorkspaceOrganizations(initialData?: ClientOrganization[]) {
  const signature =
    initialData
      ?.map((item) => `${item.id}:${item.name}:${item.slug}:${item.logo ?? ""}`)
      .join("|") ?? null;

  return useSyncedWorkspaceQuery(
    workspaceKeys.organizations(),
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
    signature,
  );
}

export function useActiveWorkspaceOrganization(
  initialData?: ClientActiveOrganization | null,
) {
  const signature =
    initialData === undefined
      ? null
      : initialData
        ? `${initialData.id}:${initialData.name}:${initialData.slug}:${initialData.logo ?? ""}:${initialData.members?.map((m) => `${m.id}:${m.role}`).join(",") ?? ""}`
        : "__none__";

  return useSyncedWorkspaceQuery(
    workspaceKeys.activeOrganization(),
    fetchFullOrganizationClient,
    initialData,
    signature,
  );
}

export function useSwitchOrganization() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [isRefreshing, startTransition] = React.useTransition();

  const mutation = useMutation({
    mutationFn: async (organizationId: string | null) => {
      const response = await organization.setActive({ organizationId });
      if (response.error) {
        throw new Error(
          response.error.message ?? "Unable to switch organization.",
        );
      }

      if (!organizationId) {
        return null;
      }

      return fetchFullOrganizationClient().catch(() => null);
    },
    onSuccess: async (fullOrganization, organizationId) => {
      await syncWorkspaceAfterOrgChange(
        queryClient,
        organizationId ?? null,
        fullOrganization,
      );

      startTransition(() => {
        router.refresh();
      });
    },
  });

  return {
    ...mutation,
    isRefreshing,
    isSwitching: mutation.isPending || isRefreshing,
    switchingOrganizationId: mutation.isPending
      ? mutation.variables
      : undefined,
  };
}

export interface CreateOrganizationInput {
  name: string;
  slug: string;
  logo?: string | null;
}

export function useCreateOrganization() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async ({ name, slug, logo }: CreateOrganizationInput) => {
      const response = await organization.create({
        name: name.trim(),
        slug: slug.trim(),
        ...(logo ? { logo } : {}),
      });

      if (response.error || !response.data) {
        throw new Error(
          response.error?.message ?? "Unable to create organization.",
        );
      }

      // Better Auth's organization.create updates the DB session without refreshing
      // the signed cookie cache, so explicitly activate to keep RSC reads in sync.
      const setActiveResponse = await organization.setActive({
        organizationId: response.data.id,
      });

      if (setActiveResponse.error) {
        throw new Error(
          setActiveResponse.error.message ??
            "Organization created, but activating it failed. Select it from the switcher.",
        );
      }

      const fullOrganization = await fetchFullOrganizationClient().catch(
        () => null,
      );

      return {
        organization: response.data,
        fullOrganization,
      };
    },
    onSuccess: async ({ organization: created, fullOrganization }) => {
      queryClient.setQueryData<ClientOrganization[]>(
        workspaceKeys.organizations(),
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

      await syncWorkspaceAfterOrgChange(
        queryClient,
        created.id,
        fullOrganization,
      );
      router.push("/organization");
    },
  });

  return {
    ...mutation,
    isCreating: mutation.isPending,
  };
}
