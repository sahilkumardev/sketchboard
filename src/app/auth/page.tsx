import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AuthLayout } from "@/auth/components/auth-layout";
import { AuthPanel } from "@/auth/components/auth-panel";
import { sanitizeCallbackURL, takeFirstQueryValue } from "@/auth/lib/providers";
import { getServerSession } from "@/auth/lib/server-session";
import { BoneyardSuspense } from "@/components/boneyard";

export const metadata: Metadata = {
  title: "Sign in",
};

async function AuthContent({
  searchParams,
}: Pick<PageProps<"/auth">, "searchParams">) {
  const [session, resolvedSearchParams] = await Promise.all([
    getServerSession(),
    searchParams,
  ]);

  if (session) {
    const callbackURL = sanitizeCallbackURL(
      takeFirstQueryValue(resolvedSearchParams.callbackURL),
    );
    redirect(callbackURL);
  }

  return <AuthPanel />;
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
