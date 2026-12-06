import "server-only";

import { env } from "@env";
import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { cache } from "react";

import {
  type AuthActiveOrganization,
  type AuthOrganization,
  type AuthSession,
  auth,
} from "@/auth/lib/auth";
import { database } from "@/lib/database";

export interface WorkspaceOrganizationsData {
  organizations: AuthOrganization[];
  activeOrganization: AuthActiveOrganization | null;
  activeRole: string | null;
}

export interface WorkspaceContext {
  session: AuthSession | null;
  workspace: WorkspaceOrganizationsData;
}

export interface AuthenticatedWorkspaceContext {
  session: AuthSession;
  workspace: WorkspaceOrganizationsData;
}

const EMPTY_WORKSPACE: WorkspaceOrganizationsData = {
  organizations: [],
  activeOrganization: null,
  activeRole: null,
};

async function callAuthApi<T>(
  operation: (requestHeaders: Headers) => Promise<T>,
  fallback: T,
): Promise<T> {
  const requestHeaders = await headers();

  try {
    return await operation(requestHeaders);
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof APIError) {
      return fallback;
    }
    throw error;
  }
}

export const getServerSession = cache(
  async (): Promise<AuthSession | null> =>
    auth.api.getSession({ headers: await headers() }),
);

export interface RegistrationLimitStatus {
  userCount: number;
  maxUsers: number | null;
  isRegistrationClosed: boolean;
}

export const getRegistrationLimitStatus = cache(
  async (): Promise<RegistrationLimitStatus> => {
    const maxUsers = env.MAX_REGISTERED_USERS ?? null;
    if (maxUsers === null) {
      return {
        userCount: 0,
        maxUsers: null,
        isRegistrationClosed: false,
      };
    }

    const userCount = await database.user.count();
    return {
      userCount,
      maxUsers,
      isRegistrationClosed: userCount >= maxUsers,
    };
  },
);

export async function requireServerSession(
  callbackURL: string,
): Promise<AuthSession> {
  const session = await getServerSession();
  if (!session) {
    redirect(`/auth?callbackURL=${encodeURIComponent(callbackURL)}`);
  }

  return session;
}

export const getWorkspaceContext = cache(
  async (): Promise<WorkspaceContext> => {
    const session = await getServerSession();
    if (!session) {
      return {
        session: null,
        workspace: EMPTY_WORKSPACE,
      };
    }

    const hasActiveOrg = Boolean(session.session.activeOrganizationId);

    const [organizations, activeOrganization, activeMemberRole] =
      await Promise.all([
        callAuthApi(
          async (h) => (await auth.api.listOrganizations({ headers: h })) ?? [],
          [] as AuthOrganization[],
        ),
        hasActiveOrg
          ? callAuthApi(
              async (h) =>
                (await auth.api.getFullOrganization({ headers: h })) ?? null,
              null,
            )
          : Promise.resolve(null),
        hasActiveOrg
          ? callAuthApi(
              async (h) =>
                (await auth.api.getActiveMemberRole({ headers: h })) ?? null,
              null,
            )
          : Promise.resolve(null),
      ]);

    return {
      session,
      workspace: {
        organizations,
        activeOrganization,
        activeRole: activeOrganization
          ? (activeMemberRole?.role ?? null)
          : null,
      },
    };
  },
);

export async function requireWorkspaceContext(
  callbackURL: string,
): Promise<AuthenticatedWorkspaceContext> {
  const context = await getWorkspaceContext();
  if (!context.session) {
    redirect(`/auth?callbackURL=${encodeURIComponent(callbackURL)}`);
  }

  return {
    session: context.session,
    workspace: context.workspace,
  };
}
