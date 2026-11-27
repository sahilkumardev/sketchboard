import { redirect } from "next/navigation";

import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { sanitizeRelativeRedirectPath } from "@/features/auth/actions/sign-in-with-social-provider";
import { AuthContainer } from "@/features/auth/components/auth-container";
import { SocialAuthButtons } from "@/features/auth/components/social-auth-buttons";
import { getServerSession } from "@/features/auth/server/get-server-session";
import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants";

interface AuthPageProps {
  searchParams: Promise<{
    error?: string | string[];
    callbackURL?: string | string[];
  }>;
}

function takeFirstQueryValue(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function AuthPage({ searchParams }: AuthPageProps) {
  const [session, resolvedSearchParams] = await Promise.all([
    getServerSession(),
    searchParams,
  ]);

  const safeCallbackURL = sanitizeRelativeRedirectPath(
    takeFirstQueryValue(resolvedSearchParams.callbackURL),
    WORKSPACE_ROOT_PATH,
  );

  if (session) {
    redirect(safeCallbackURL);
  }

  return (
    <MaxWidthWrapper>
      <AuthContainer>
        <SocialAuthButtons
          callbackURL={safeCallbackURL}
          hasError={Boolean(resolvedSearchParams.error)}
        />
      </AuthContainer>
    </MaxWidthWrapper>
  );
}
