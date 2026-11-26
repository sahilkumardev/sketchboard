"use client";

import * as React from "react";

import { authClient, useSession } from "@/features/auth/client/auth-client";

export type ClientSession = typeof authClient.$Infer.Session;

export function useClientSession() {
  const { data, isPending, error, refetch } = useSession();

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
