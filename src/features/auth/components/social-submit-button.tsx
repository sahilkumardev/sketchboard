"use client";

import { ArrowRight01Icon, Loading03Icon } from "@hugeicons/core-free-icons";
import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

import { Icon } from "@/components/ui/icons";

interface SocialSubmitButtonProps {
  provider: "google" | "github";
  label: string;
  icon: ReactNode;
}

export function SocialSubmitButton({
  provider,
  label,
  icon,
}: SocialSubmitButtonProps) {
  const { pending, data } = useFormStatus();
  const isSubmittingThisProvider =
    pending && data?.get("provider") === provider;

  return (
    <button
      type="submit"
      name="provider"
      value={provider}
      disabled={pending}
      aria-busy={isSubmittingThisProvider}
      className="group relative flex h-11 w-full cursor-pointer items-center justify-center border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:border-foreground/30 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-55"
    >
      <span className="flex items-center gap-1.5">
        <span className="flex size-5 items-center justify-center">
          {isSubmittingThisProvider ? (
            <Icon icon={Loading03Icon} className="size-4 animate-spin" />
          ) : (
            icon
          )}
        </span>
        <span>{isSubmittingThisProvider ? "Redirecting..." : label}</span>
        <Icon
          icon={ArrowRight01Icon}
          strokeWidth={2.5}
          className="size-4 -translate-x-1 text-muted-foreground opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
        />
      </span>
    </button>
  );
}
