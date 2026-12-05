"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import * as React from "react";

import { signOut, workspaceQueryKeys } from "@/auth/lib/auth-client";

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
      queryClient.setQueryData(workspaceQueryKeys.session(), null);
      queryClient.removeQueries({
        queryKey: workspaceQueryKeys.organizations(),
      });
      queryClient.removeQueries({
        queryKey: workspaceQueryKeys.activeOrganization(),
      });
      await queryClient.invalidateQueries({ queryKey: workspaceQueryKeys.all });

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
