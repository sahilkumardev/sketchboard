"use client";

import { ArrowRight01Icon, Loading03Icon } from "@hugeicons/core-free-icons";
import { cva, type VariantProps } from "class-variance-authority";
import { useFormStatus } from "react-dom";

import { Icon } from "@/components/ui/icons";

const socialButtonVariants = cva(
  "group relative flex h-11 w-full cursor-pointer items-center justify-between rounded-lg border px-4 text-sm font-medium outline-none transition-colors duration-150 disabled:pointer-events-none disabled:opacity-55",
  {
    variants: {
      variant: {
        default:
          "border-border bg-background text-foreground hover:border-foreground/25 hover:bg-muted/50 focus-visible:border-primary",
        primary:
          "border-primary bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:border-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface SocialSubmitButtonProps extends VariantProps<
  typeof socialButtonVariants
> {
  provider: string;
  label: string;
  icon: React.ReactNode;
}

export function SocialSubmitButton({
  provider,
  label,
  icon,
}: SocialSubmitButtonProps) {
  const { pending, data } = useFormStatus();
  const isCurrentPending = pending && data?.get("provider") === provider;

  return (
    <button
      type="submit"
      name="provider"
      value={provider}
      disabled={pending}
      aria-busy={isCurrentPending}
      className="group relative flex h-11 w-full cursor-pointer items-center justify-center rounded-lg border px-4 text-sm font-medium outline-none transition-colors duration-150 disabled:pointer-events-none disabled:opacity-55 hover:bg-accent "
    >
      <span className="flex items-center gap-0.5">
        <span className="flex size-5 items-center justify-center">
          {isCurrentPending ? (
            <Icon icon={Loading03Icon} className="size-4 animate-spin" />
          ) : (
            icon
          )}
        </span>
        <span className="-mb-0.5">
          {isCurrentPending ? "Redirecting..." : label}
        </span>

        <Icon
          icon={ArrowRight01Icon}
          strokeWidth={3}
          className="size-4 text-muted-foreground opacity-0 -translate-x-1 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
        />
      </span>
    </button>
  );
}
