import {
  inferAdditionalFields,
  organizationClient,
} from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

import type { Auth } from "@/features/auth/lib/auth";

export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<Auth>(), organizationClient()],
});

export const { signIn, signOut, useSession, getSession } = authClient;

export type ClientSession = typeof authClient.$Infer.Session;
export type ClientUser = ClientSession["user"];
export type SocialSignInInput = Parameters<typeof authClient.signIn.social>[0];
export type SocialSignInResult = Awaited<
  ReturnType<typeof authClient.signIn.social>
>;
