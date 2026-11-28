"use client";

import { Loading03Icon, Logout01Icon } from "@hugeicons/core-free-icons";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { clearAuthenticatedPwaCache } from "@/components/pwa-registrar";
import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

interface SignOutButtonProps {
  className?: string;
}

export function SignOutButton({ className }: SignOutButtonProps) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSignOut() {
    if (isSigningOut) {
      return;
    }

    setIsSigningOut(true);
    setErrorMessage(null);

    try {
      clearAuthenticatedPwaCache();

      const response = await fetch("/api/auth/sign-out", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });

      if (!response.ok) {
        setErrorMessage("Could not sign out. Try again.");
        setIsSigningOut(false);
        return;
      }

      router.replace("/auth");
      router.refresh();
    } catch {
      setErrorMessage("Network error while signing out.");
      setIsSigningOut(false);
    }
  }

  return (
    <div className="space-y-1.5">
      <button
        type="button"
        disabled={isSigningOut}
        onClick={() => {
          void handleSignOut();
        }}
        className={cn(
          "flex w-full items-center justify-between border border-border bg-paper px-3 py-2 text-xs font-medium text-foreground outline-none transition-colors hover:border-foreground hover:bg-card focus-visible:border-foreground disabled:opacity-60",
          className,
        )}
      >
        <span>{isSigningOut ? "Signing out..." : "Sign out"}</span>
        <Icon
          icon={isSigningOut ? Loading03Icon : Logout01Icon}
          size={14}
          strokeWidth={1.75}
          className={cn(
            "text-muted-foreground",
            isSigningOut && "animate-spin",
          )}
        />
      </button>

      {errorMessage ? (
        <output className="block text-[11px] font-medium text-destructive">
          {errorMessage}
        </output>
      ) : null}
    </div>
  );
}
