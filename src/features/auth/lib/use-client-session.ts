"use client";

import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import * as React from "react";

import type { AuthSocialProvider } from "@/features/auth/lib/auth";
import {
  type ClientSession,
  getSession,
  type SocialSignInInput,
  signIn,
  signOut,
} from "@/features/auth/lib/auth-client";
import {
  AUTH_ERROR_CALLBACK_URL,
  sanitizeCallbackURL,
} from "@/features/auth/lib/providers";

export const authKeys = {
  all: ["auth"] as const,
  session: () => [...authKeys.all, "session"] as const,
};

export function sessionQueryOptions() {
  return queryOptions<ClientSession | null>({
    queryKey: authKeys.session(),
    queryFn: async () => {
      const response = await getSession();
      if (response.error) {
        throw new Error(
          response.error.message ?? "Unable to load active session.",
        );
      }

      return response.data ?? null;
    },
  });
}

export type SocialSignInVariables = Omit<
  SocialSignInInput,
  "provider" | "callbackURL" | "errorCallbackURL"
> & {
  provider: AuthSocialProvider;
  callbackURL?: string;
};

export function useClientSession() {
  const { data, isPending, error, refetch } = useQuery(sessionQueryOptions());

  return React.useMemo(
    () => ({
      session: data?.session ?? null,
      user: data?.user ?? null,
      isAuthenticated: Boolean(data?.session),
      isPending,
      error,
      refetch,
    }),
    [data, isPending, error, refetch],
  );
}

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

  const isRedirecting =
    mutation.isPending ||
    Boolean(mutation.data?.redirect && mutation.data?.url);

  return {
    ...mutation,
    isRedirecting,
  };
}

export function useSignOut() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const response = await signOut();
      if (response.error) {
        throw new Error(response.error.message ?? "Unable to sign out.");
      }

      return response.data;
    },
    onSuccess: async () => {
      queryClient.setQueryData(authKeys.session(), null);
      await queryClient.invalidateQueries({ queryKey: authKeys.all });
    },
  });
}
