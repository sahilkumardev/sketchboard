"use client";

import { AlertCircleIcon, Logout01Icon } from "@hugeicons/core-free-icons";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useSignOut } from "@/features/auth/lib/use-client-session";

export function SignOutButton() {
  const router = useRouter();
  const { mutate: signOutUser, isPending, error, reset } = useSignOut();

  return (
    <div className="flex flex-col items-start gap-2.5">
      <Button
        type="button"
        variant="secondary"
        size="md"
        disabled={isPending}
        focusableWhenDisabled
        onClick={() => {
          if (isPending) {
            return;
          }
          reset();
          signOutUser(undefined, {
            onSuccess: () => {
              router.refresh();
            },
          });
        }}
      >
        {isPending ? (
          <span
            aria-hidden="true"
            className="size-4 shrink-0 animate-spin rounded-full border-2 border-current/25 border-t-current motion-reduce:[animation-duration:6s]"
          />
        ) : (
          <Icon icon={Logout01Icon} size={18} strokeWidth={2} />
        )}
        <span>Sign out</span>
      </Button>

      <output className="sr-only">
        {isPending ? "Signing out of SketchBoard…" : ""}
      </output>

      <div role="alert" aria-atomic="true">
        {error ? (
          <div className="flex items-start gap-2 rounded-xl border border-accent bg-paper px-3 py-2 text-xs leading-relaxed text-foreground">
            <Icon
              icon={AlertCircleIcon}
              size={16}
              className="mt-0.5 shrink-0 text-accent"
            />
            <span>Unable to sign out. Try again.</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
