import { redirect } from "next/navigation"

import { AuthSection } from "@/components/auth-section"
import { MaxWidthWrapper } from "@/components/max-width-wrapper"
import { getServerSession } from "@/lib/get-server-session"
import { safeRedirectPath } from "@/lib/utils"

export default async function AuthPage({ searchParams }: PageProps<"/auth">) {
  const { callbackUrl, error } = await searchParams
  const target = safeRedirectPath(callbackUrl)

  if (await getServerSession()) {
    redirect(target)
  }

  return (
    <MaxWidthWrapper className="flex h-screen flex-col items-center justify-center gap-4">
      {error ? (
        <p
          role="alert"
          className="w-full max-w-sm rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
        >
          Sign-in did not complete. Please try again.
        </p>
      ) : null}
      <AuthSection callbackURL={target} />
    </MaxWidthWrapper>
  )
}
