import "server-only";

import { headers } from "next/headers";
import { cache } from "react";

import { auth } from "@/features/auth/server/auth";

export const getServerSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

export type ServerSession = Awaited<ReturnType<typeof getServerSession>>;
