import { env } from "@env";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { lastLoginMethod, organization } from "better-auth/plugins";
import type { SocialProvider } from "better-auth/social-providers";

import { USER_LIMIT_ERROR_CODE } from "@/auth/lib/providers";
import { database } from "@/lib/database";

const trustedOrigins = Array.from(
  new Set([
    env.BETTER_AUTH_URL,
    ...(env.NEXT_PUBLIC_APP_URL ? [env.NEXT_PUBLIC_APP_URL] : []),
  ]),
);

export const auth = betterAuth({
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
  trustedOrigins,
  database: prismaAdapter(database, { provider: "postgresql" }),
  emailAndPassword: { enabled: false },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5,
      strategy: "compact",
    },
  },
  account: {
    encryptOAuthTokens: true,
  },
  rateLimit: {
    enabled: true,
  },
  databaseHooks: {
    user: {
      create: {
        before: async () => {
          const maxUsers = env.MAX_REGISTERED_USERS;
          if (maxUsers === undefined) {
            return;
          }

          const userCount = await database.user.count();
          if (userCount >= maxUsers) {
            throw new APIError("FORBIDDEN", {
              code: USER_LIMIT_ERROR_CODE,
              message: `Registration is closed because the ${maxUsers}-user limit has been reached.`,
            });
          }
        },
      },
    },
  },
  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
  },
  plugins: [
    organization({
      allowUserToCreateOrganization: true,
      creatorRole: "owner",
    }),
    lastLoginMethod({
      storeInDatabase: true,
    }),
    nextCookies(),
  ],
});

export type Auth = typeof auth;
export type AuthSession = typeof auth.$Infer.Session;
export type AuthUser = AuthSession["user"];
export type AuthOrganization = typeof auth.$Infer.Organization;
export type AuthActiveOrganization = typeof auth.$Infer.ActiveOrganization;
export type AuthOrganizationMember = typeof auth.$Infer.Member;
export type AuthSocialProvider = Extract<
  SocialProvider,
  keyof typeof auth.options.socialProviders
>;
