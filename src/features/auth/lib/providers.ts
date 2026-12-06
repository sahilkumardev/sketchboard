import { GithubIcon, GoogleIcon } from "@hugeicons/core-free-icons";

import type { AuthSocialProvider } from "@/auth/lib/auth";
import type { IconType } from "@/components/ui/icon";
import type { SocialSignInInput } from "@/features/auth/lib/auth-client";

export const DEFAULT_AUTH_CALLBACK_URL = "/";
export const AUTH_ERROR_CALLBACK_URL = "/auth";
export const MAX_REGISTERED_USERS = 2;
export const USER_LIMIT_ERROR_CODE = "user_limit_reached";

export interface SocialProviderItem {
  id: AuthSocialProvider;
  label: string;
  icon: IconType;
}

export const SOCIAL_PROVIDERS: readonly SocialProviderItem[] = [
  {
    id: "google",
    label: "Continue with Google",
    icon: GoogleIcon,
  },
  {
    id: "github",
    label: "Continue with GitHub",
    icon: GithubIcon,
  },
] as const;

export type SocialSignInVariables = Omit<
  SocialSignInInput,
  "provider" | "callbackURL" | "errorCallbackURL"
> & {
  provider: AuthSocialProvider;
  callbackURL?: string;
};

export function takeFirstQueryValue(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function sanitizeCallbackURL(raw?: string | null): string {
  if (!raw) {
    return DEFAULT_AUTH_CALLBACK_URL;
  }

  const trimmed = raw.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\")
  ) {
    return DEFAULT_AUTH_CALLBACK_URL;
  }

  try {
    const parsed = new URL(trimmed, "http://localhost");
    if (parsed.origin !== "http://localhost") {
      return DEFAULT_AUTH_CALLBACK_URL;
    }

    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return DEFAULT_AUTH_CALLBACK_URL;
  }
}

export function getAuthErrorMessage(
  errorCode?: string | null,
  mutationError?: Error | null,
): string | null {
  if (mutationError) {
    return "Unable to start sign-in. Check your connection and try again.";
  }

  if (!errorCode) {
    return null;
  }

  switch (errorCode) {
    case "access_denied":
      return "Sign-in was canceled. Choose a provider to try again.";
    case "account_not_linked":
      return "This email is linked to a different provider. Sign in with that provider instead.";
    case "unable_to_create_user":
      return "Unable to finish setting up your account. Try again.";
    case USER_LIMIT_ERROR_CODE:
      return `New registrations are closed (${MAX_REGISTERED_USERS}-user limit reached). Existing members can still sign in.`;
    default:
      return "Unable to sign in. Choose a provider to try again.";
  }
}
