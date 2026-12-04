"use client";

import { AlertCircleIcon } from "@hugeicons/core-free-icons";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  getAuthErrorMessage,
  SOCIAL_PROVIDERS,
  sanitizeCallbackURL,
} from "@/features/auth/lib/providers";
import { useSocialSignIn } from "@/features/auth/lib/use-client-session";

export function AuthPanel() {
  const searchParams = useSearchParams();
  const {
    mutate: signInWithProvider,
    isRedirecting,
    variables,
    error: mutationError,
    reset,
  } = useSocialSignIn();

  const callbackURL = sanitizeCallbackURL(searchParams.get("callbackURL"));
  const errorMessage = getAuthErrorMessage(
    searchParams.get("error"),
    mutationError,
  );
  const activeProvider = isRedirecting ? variables?.provider : undefined;

  return (
    <section aria-labelledby="auth-heading" className="w-full space-y-6">
      <header className="space-y-2">
        <h1
          id="auth-heading"
          className="text-balance text-2xl font-semibold tracking-tight text-foreground"
        >
          Welcome to SketchBoard
        </h1>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          Sign in with Google or GitHub to open your workspace.
        </p>
      </header>

      <div className="flex flex-col gap-3">
        {SOCIAL_PROVIDERS.map(({ id, label, icon }) => {
          const isCurrent = activeProvider === id;

          return (
            <Button
              key={id}
              type="button"
              variant="secondary"
              size="lg"
              className="w-full justify-center gap-2.5"
              disabled={isRedirecting}
              focusableWhenDisabled
              onClick={() => {
                if (isRedirecting) {
                  return;
                }
                reset();
                signInWithProvider({ provider: id, callbackURL });
              }}
            >
              {isCurrent ? (
                <span
                  aria-hidden="true"
                  className="size-4 shrink-0 animate-spin rounded-full border-2 border-current/25 border-t-current motion-reduce:[animation-duration:6s]"
                />
              ) : (
                <Icon icon={icon} size={18} strokeWidth={2} />
              )}
              <span>{label}</span>
            </Button>
          );
        })}
      </div>

      <output className="sr-only">
        {activeProvider
          ? `Redirecting to ${activeProvider === "google" ? "Google" : "GitHub"}…`
          : ""}
      </output>

      <div role="alert" aria-atomic="true">
        {errorMessage ? (
          <div className="flex items-start gap-2.5 rounded-xl border border-accent bg-card px-3.5 py-2.5 text-sm leading-relaxed text-foreground">
            <Icon
              icon={AlertCircleIcon}
              size={18}
              className="mt-0.5 shrink-0 text-accent"
            />
            <span>{errorMessage}</span>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function AuthPanelFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading sign-in options"
      className="w-full space-y-6"
    >
      <div className="space-y-2">
        <div className="h-8 w-56 rounded-md bg-paper" />
        <div className="h-5 w-72 max-w-full rounded-md bg-paper" />
      </div>

      <div className="flex flex-col gap-3">
        <div className="h-11 w-full rounded-xl border border-border bg-card" />
        <div className="h-11 w-full rounded-xl border border-border bg-card" />
      </div>
    </section>
  );
}
