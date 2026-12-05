"use client";

import { useMutation } from "@tanstack/react-query";
import * as React from "react";

import { signIn } from "@/auth/lib/auth-client";
import {
  AUTH_ERROR_CALLBACK_URL,
  type SocialSignInVariables,
  sanitizeCallbackURL,
} from "@/auth/lib/providers";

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
