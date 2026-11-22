import "server-only";
import * as React from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { logger } from "@/lib/logger";
import { Session, User } from "better-auth";

export type ServerSessionContext = {
  isAuthenticated: boolean;
  user: User | null;
  session: Session | null;
};

const EMPTY_SESSION: ServerSessionContext = {
  isAuthenticated: false,
  user: null,
  session: null,
};

export const getServerSession = React.cache(
  async (): Promise<ServerSessionContext> => {
    try {
      const requestHeaders = await headers();
      const sessionResult = await auth.api.getSession({
        headers: requestHeaders,
      });
      const isAuthenticated = Boolean(
        sessionResult?.user && sessionResult?.session,
      );

      logger.info("Fetching server session");

      return {
        isAuthenticated,
        user: sessionResult?.user ?? null,
        session: sessionResult?.session ?? null,
      };
    } catch (error) {
      logger.error({ error }, "Failed to resolve server session");
      return EMPTY_SESSION;
    }
  },
);
