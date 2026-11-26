"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/features/auth/server/auth";

const DEFAULT_CALLBACK_URL = "/";
const AUTH_ERROR_URL = "/auth?error=oauth";

const providerSchema = z.enum(["google", "github"]);

function toSafePath(value: FormDataEntryValue | null, fallback: string) {
  if (typeof value !== "string") return fallback;

  const isRelativePath =
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.startsWith("/\\");

  return isRelativePath ? value : fallback;
}

export async function signInWithSocialProvider(formData: FormData) {
  const provider = providerSchema.safeParse(formData.get("provider"));
  if (!provider.success) redirect(AUTH_ERROR_URL);

  const callbackURL = toSafePath(
    formData.get("callbackURL"),
    DEFAULT_CALLBACK_URL,
  );

  let providerUrl: string | undefined;

  try {
    const result = await auth.api.signInSocial({
      body: {
        provider: provider.data,
        callbackURL,
        errorCallbackURL: AUTH_ERROR_URL,
      },
      headers: await headers(),
    });
    providerUrl = result.url;
  } catch (error) {
    console.error("[auth] social sign-in failed", error);
  }

  redirect(providerUrl ?? AUTH_ERROR_URL);
}
