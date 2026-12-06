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
import { useSocialSignIn } from "@/features/auth/hooks/use-social-sign-in";

export function AuthPanel({
  isRegistrationClosed = false,
  maxRegisteredUsers = null,
}: {
  isRegistrationClosed?: boolean;
  maxRegisteredUsers?: number | null;
}) {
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
  const errorCodes = searchParams.getAll("error");
  const errorMessage = getAuthErrorMessage(
    errorCodes.at(-1) ?? null,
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

      {isRegistrationClosed ? (
        <output className="mt-4 block rounded-xl border border-black/10 bg-black/[0.03] px-3.5 py-2.5 text-xs leading-relaxed text-black/75">
          {maxRegisteredUsers !== null
            ? `New registrations are closed (${maxRegisteredUsers}/${maxRegisteredUsers} users registered). Existing workspace members can still sign in.`
            : "New registrations are currently closed. Existing workspace members can still sign in."}
        </output>
      ) : null}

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

      <InlineAlert message={errorMessage} surface="card" className="mt-4" />
    </section>
  );
}
