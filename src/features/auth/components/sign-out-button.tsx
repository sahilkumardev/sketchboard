"use client";

import { Logout01Icon } from "@hugeicons/core-free-icons";

import { useSignOut } from "@/auth/lib/workspace-client";
import { InlineAlert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function SignOutButton() {
  const { mutate: signOutUser, isSigningOut, error, reset } = useSignOut();

  return (
    <div className="flex flex-col items-start gap-2.5">
      <Button
        type="button"
        variant="secondary"
        size="default"
        loading={isSigningOut}
        focusableWhenDisabled
        onClick={() => {
          if (isSigningOut) {
            return;
          }
          reset();
          signOutUser();
        }}
      >
        {!isSigningOut ? (
          <Icon icon={Logout01Icon} size={18} strokeWidth={2} />
        ) : null}
        <span>Sign out</span>
      </Button>

      <output className="sr-only">
        {isSigningOut ? "Signing out of SketchBoard…" : ""}
      </output>

      <InlineAlert
        message={error ? "Unable to sign out. Try again." : null}
        compact
      />
    </div>
  );
}
