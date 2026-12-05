import "server-only";

import { headers } from "next/headers";
import { cache } from "react";

import { auth } from "@/features/auth/lib/auth";

export const getOrganization = cache(async () => {
  const organization = await auth.api.getFullOrganization({
    headers: await headers(),
  });
  return { organization };
});
