import "server-only";

import { headers } from "next/headers";
import { cache } from "react";

import { type AuthSession, auth } from "@/features/auth/lib/auth";

export const getServerSession = cache(
  async (): Promise<AuthSession | null> =>
    auth.api.getSession({ headers: await headers() }),
);

export type ServerSession = AuthSession | null;
