"use client";

import { useState } from "react";

import { authClient } from "@/lib/auth-client";

type SocialProvider = "github" | "google";

interface AuthSectionProps {
  callbackURL?: string;
  errorCallbackURL?: string;
}

const PROVIDERS: ReadonlyArray<{
  id: SocialProvider;
  label: string;
  icon: () => React.ReactNode;
}> = [
  {
    id: "google",
    label: "Continue with Google",
    icon: GoogleIcon,
  },
  {
    id: "github",
    label: "Continue with GitHub",
    icon: GitHubIcon,
  },
];

function sanitizeCallbackUrl(url: string): string {
  return url.startsWith("/") && !url.startsWith("//") ? url : "/";
}

export function AuthSection({
  callbackURL = "/",
  errorCallbackURL = "/auth?error=oauth",
}: AuthSectionProps) {
  const [pendingProvider, setPendingProvider] = useState<SocialProvider | null>(
    null,
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isPending = pendingProvider !== null;

  async function handleSocialSignIn(provider: SocialProvider) {
    if (isPending) {
      return;
    }

    setPendingProvider(provider);
    setErrorMessage(null);

    try {
      const result = await authClient.signIn.social({
        provider,
        callbackURL: sanitizeCallbackUrl(callbackURL),
        errorCallbackURL: sanitizeCallbackUrl(errorCallbackURL),
      });

      if (result.error) {
        setErrorMessage(
          result.error.message ??
            `Unable to continue with ${provider}. Please try again.`,
        );
        setPendingProvider(null);
      }
      // On success, Better Auth redirects the browser; keep pending state
      // active to avoid a brief button re-enable flash before navigation.
    } catch {
      setErrorMessage("Network error. Please check your connection and retry.");
      setPendingProvider(null);
    }
  }

  return (
    <section aria-label="Sign in options" className="w-full max-w-sm space-y-3">
      <div className="flex flex-col gap-2.5">
        {PROVIDERS.map(({ id, label, icon: Icon }) => {
          const isCurrentLoading = pendingProvider === id;

          return (
            <button
              key={id}
              type="button"
              disabled={isPending}
              aria-busy={isCurrentLoading}
              onClick={() => {
                void handleSocialSignIn(id);
              }}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-neutral-300 bg-white px-4 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 disabled:cursor-not-allowed disabled:opacity-60 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900 dark:focus-visible:outline-neutral-100"
            >
              {isCurrentLoading ? <SpinnerIcon /> : <Icon />}
              <span>{isCurrentLoading ? "Redirecting..." : label}</span>
            </button>
          );
        })}
      </div>

      {errorMessage ? (
        <p
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
        >
          {errorMessage}
        </p>
      ) : null}
    </section>
  );
}

function SpinnerIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4Z"
      />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3c-1.07.72-2.45 1.15-4.08 1.15-3.14 0-5.8-2.12-6.75-4.97H1.25v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.25 14.27a7.2 7.2 0 0 1 0-4.54V6.64H1.25a12 12 0 0 0 0 10.72l4-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.35.61 4.6 1.8l3.45-3.45C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.25 6.64l4 3.09C6.2 6.88 8.86 4.76 12 4.76Z"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}
