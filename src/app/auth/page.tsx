import { redirect } from "next/navigation";

import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { AuthContainer } from "@/features/auth/components/auth-container";
import { SocialAuthButtons } from "@/features/auth/components/social-auth-buttons";
import { getServerSession } from "@/features/auth/server/get-server-session";

interface AuthPageProps {
  searchParams: Promise<{ error?: string | string[] }>;
}

export default async function AuthPage({ searchParams }: AuthPageProps) {
  const [session, { error }] = await Promise.all([
    getServerSession(),
    searchParams,
  ]);

  if (session) redirect("/");

  return (
    <MaxWidthWrapper>
      <AuthContainer>
        <SocialAuthButtons hasError={Boolean(error)} />
      </AuthContainer>
    </MaxWidthWrapper>
  );
}
