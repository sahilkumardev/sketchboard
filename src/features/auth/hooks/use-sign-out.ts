"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import * as React from "react";

import { signOut } from "@/auth/lib/auth-client";
import { workspaceKeys } from "@/features/auth/lib/workspace-client";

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
