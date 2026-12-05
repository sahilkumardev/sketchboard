"use client";

import { useSearchParams } from "next/navigation";
import * as React from "react";

import { authClient } from "@/auth/lib/auth-client";
import {
  getAuthErrorMessage,
  SOCIAL_PROVIDERS,
  sanitizeCallbackURL,
} from "@/auth/lib/providers";
import { InlineAlert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { useSocialSignIn } from "@/features/auth/hooks/use-social-sign-in";

export function AuthPanel() {
  const searchParams = useSearchParams();
  const {
    mutate: signInWithProvider,
    isRedirecting,
    variables,
    error: mutationError,
    reset,
  } = useSocialSignIn();
  const [lastMethod, setLastMethod] = React.useState<string | null>(null);

  React.useEffect(() => {
    setLastMethod(authClient.getLastUsedLoginMethod() ?? null);
  }, []);

  const callbackURL = sanitizeCallbackURL(searchParams.get("callbackURL"));
  const errorMessage = getAuthErrorMessage(
    searchParams.get("error"),
    mutationError,
  );
  const activeProvider = isRedirecting ? variables?.provider : undefined;

  return (
    <section aria-labelledby="auth-heading" className="w-full">
      <header>
        <h1 id="auth-heading" className="text-2xl font-medium">
          Welcome to SketchBoard
        </h1>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground mt-0.5">
          Sign in with Google or GitHub to open your workspace.
        </p>
      </header>

      <div className="flex flex-col gap-4 mt-8">
        {SOCIAL_PROVIDERS.map(({ id, label, icon }) => {
          const isCurrent = activeProvider === id;

          return (
            <Button
              key={id}
              type="button"
              variant="secondary"
              size="lg"
              className="w-full justify-center gap-2.5 relative"
              loading={isCurrent}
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
              {!isCurrent ? (
                <Icon icon={icon} size={18} strokeWidth={2} />
              ) : null}
              <span>{label}</span>
              {lastMethod === id ? (
                <Badge variant="secondary" className="absolute right-3 -top-3">
                  Last used
                </Badge>
              ) : null}
            </Button>
          );
        })}
      </div>

      <output className="sr-only">
        {activeProvider
          ? `Redirecting to ${activeProvider === "google" ? "Google" : "GitHub"}…`
          : ""}
      </output>

      <InlineAlert message={errorMessage} surface="card" />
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
        <Skeleton className="h-8 w-56 rounded-md" />
        <Skeleton className="h-5 w-72 max-w-full rounded-md" />
      </div>

      <div className="flex flex-col gap-3">
        <Skeleton className="h-11 w-full border border-border bg-card" />
        <Skeleton className="h-11 w-full border border-border bg-card" />
      </div>
    </section>
  );
}
