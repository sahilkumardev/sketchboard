"use client";

import * as React from "react";
import { authClient } from "@/lib/auth-client";
import { logger } from "@/lib/logger";
import { Session, User } from "better-auth";

export type ClientSessionContext = {
  isAuthenticated: boolean;
  isPending: boolean;
  user: User | null;
  session: Session | null;
};

export function useClientSession(): ClientSessionContext {
  const { data, isPending } = authClient.useSession();
  const isAuthenticated = Boolean(data?.user);

  React.useEffect(() => {
    logger.info(
      {
        isPending,
        isAuthenticated,
      },
      "Fetching client session state changed",
    );
  }, [isPending, isAuthenticated]);

  return React.useMemo<ClientSessionContext>(
    () => ({
      isAuthenticated,
      isPending,
      user: data?.user ?? null,
      session: data?.session ?? null,
    }),
    [isAuthenticated, isPending, data?.user, data?.session],
  );
}
