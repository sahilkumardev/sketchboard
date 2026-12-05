"use client";

import { Logout01Icon } from "@hugeicons/core-free-icons";
import { cn } from "cn";

import { useSignOut } from "@/auth/hooks/use-sign-out";
import { InlineAlert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

interface SignOutButtonProps {
  className?: string;
  buttonClassName?: string;
}

export function SignOutButton({
  className,
  buttonClassName,
}: SignOutButtonProps = {}) {
  const { mutate: signOutUser, isSigningOut, error, reset } = useSignOut();

  return (
    <div className={cn("flex flex-col items-start gap-2.5", className)}>
      <Button
        type="button"
        variant="secondary"
        size="default"
        loading={isSigningOut}
        focusableWhenDisabled
        className={buttonClassName}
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
