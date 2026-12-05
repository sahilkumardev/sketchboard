"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import * as React from "react";

import { organization } from "@/auth/lib/auth-client";
import {
  fetchActiveOrganization,
  syncActiveOrganizationCache,
} from "@/organization/lib/organization-cache";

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

      return fetchActiveOrganization().catch(() => null);
    },
    onSuccess: async (fullOrganization, organizationId) => {
      await syncActiveOrganizationCache(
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
