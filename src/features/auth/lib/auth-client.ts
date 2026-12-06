import {
  inferAdditionalFields,
  lastLoginMethodClient,
  organizationClient,
} from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

import type { Auth } from "@/auth/lib/auth";

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields<Auth>(),
    lastLoginMethodClient(),
    organizationClient(),
  ],
});

export const { signIn, signOut, getSession, organization } = authClient;

export const workspaceQueryKeys = {
  all: ["workspace"] as const,
  session: () => [...workspaceQueryKeys.all, "session"] as const,
  organizations: () => [...workspaceQueryKeys.all, "organizations"] as const,
  activeOrganization: () =>
    [...workspaceQueryKeys.all, "active-organization"] as const,
};

export type ClientSession = typeof authClient.$Infer.Session;
export type ClientUser = ClientSession["user"];
export type ClientOrganization = typeof authClient.$Infer.Organization;
export type ClientActiveOrganization =
  typeof authClient.$Infer.ActiveOrganization;
export type ClientOrganizationMember = typeof authClient.$Infer.Member;
export type SocialSignInInput = Parameters<typeof authClient.signIn.social>[0];
export type SocialSignInResult = Awaited<
  ReturnType<typeof authClient.signIn.social>
>;
