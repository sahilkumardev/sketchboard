"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { organization } from "@/auth/lib/auth-client";
import {
  appendOrganizationToCache,
  fetchActiveOrganization,
  syncActiveOrganizationCache,
} from "@/organization/lib/organization-cache";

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

      const fullOrganization = await fetchActiveOrganization().catch(
        () => null,
      );

      return {
        organization: response.data,
        fullOrganization,
      };
    },
    onSuccess: async ({ organization: created, fullOrganization }) => {
      appendOrganizationToCache(queryClient, created);
      await syncActiveOrganizationCache(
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
