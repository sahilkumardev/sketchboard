import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { AuthLayout } from "@/auth/components/auth-layout";
import { AuthPanel, AuthPanelFallback } from "@/auth/components/auth-panel";
import { getServerSession } from "@/auth/lib/get-server-session";
import { sanitizeCallbackURL, takeFirstQueryValue } from "@/auth/lib/providers";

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
      <Suspense fallback={<AuthPanelFallback />}>
        <AuthContent searchParams={props.searchParams} />
      </Suspense>
    </AuthLayout>
  );
}
