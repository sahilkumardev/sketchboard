"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { z } from "zod"

import { sanitizeRelativeRedirectPath } from "@/features/auth/lib/redirect-path"
import { auth } from "@/features/auth/server/auth"
import { WORKSPACE_ROOT_PATH } from "@/features/workspace/lib/constants"

const OAUTH_ERROR_REDIRECT_PATH = "/auth?error=oauth"
const SUPPORTED_PROVIDER_SCHEMA = z.enum(["google", "github"])

export async function signInWithSocialProvider(formData: FormData) {
  const parsedProvider = SUPPORTED_PROVIDER_SCHEMA.safeParse(
    formData.get("provider")
  )
  if (!parsedProvider.success) {
    redirect(OAUTH_ERROR_REDIRECT_PATH)
  }

  const callbackURL = sanitizeRelativeRedirectPath(
    formData.get("callbackURL"),
    WORKSPACE_ROOT_PATH
  )

  let authorizationUrl: string | undefined

  try {
    const response = await auth.api.signInSocial({
      body: {
        provider: parsedProvider.data,
        callbackURL,
        errorCallbackURL: OAUTH_ERROR_REDIRECT_PATH,
      },
      headers: await headers(),
    })
    authorizationUrl = response.url
  } catch (error: unknown) {
    console.error("[auth] social sign-in failed", error)
  }

  redirect(authorizationUrl ?? OAUTH_ERROR_REDIRECT_PATH)
}
