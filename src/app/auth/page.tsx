import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AuthLayout } from "@/auth/components/auth-layout";
import { AuthPanel } from "@/auth/components/auth-panel";
import { sanitizeCallbackURL, takeFirstQueryValue } from "@/auth/lib/providers";
import {
  getRegistrationLimitStatus,
  getServerSession,
} from "@/auth/lib/server-session";
import { BoneyardSuspense } from "@/components/boneyard";

export const metadata: Metadata = {
  title: "Sign in",
};

async function AuthContent({
  searchParams,
}: Pick<PageProps<"/auth">, "searchParams">) {
  const [session, resolvedSearchParams, registrationStatus] = await Promise.all(
    [getServerSession(), searchParams, getRegistrationLimitStatus()],
  );

  if (session) {
    const callbackURL = sanitizeCallbackURL(
      takeFirstQueryValue(resolvedSearchParams.callbackURL),
    );
    redirect(callbackURL);
  }

  return (
    <AuthPanel
      isRegistrationClosed={registrationStatus.isRegistrationClosed}
      maxRegisteredUsers={registrationStatus.maxUsers}
    />
  );
}

export default function AuthPage(props: PageProps<"/auth">) {
  return (
    <AuthLayout>
      <BoneyardSuspense name="auth-panel">
        <AuthContent searchParams={props.searchParams} />
      </BoneyardSuspense>
    </AuthLayout>
  );
}
