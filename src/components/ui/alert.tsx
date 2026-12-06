import { AlertCircleIcon } from "@hugeicons/core-free-icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type * as React from "react";

import { Icon } from "@/components/ui/icon";

const alertVariants = cva(
  "group/alert relative grid w-full gap-1 rounded-xl border px-3.5 py-2.5 text-start text-sm leading-relaxed has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pe-16 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2.5 *:[svg]:row-span-2 *:[svg]:mt-0.5 *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "border-border bg-paper text-foreground",
        destructive:
          "border-accent bg-paper text-foreground *:[svg]:text-accent",
      },
      surface: {
        paper: "bg-paper",
        card: "bg-card",
      },
    },
    defaultVariants: {
      variant: "default",
      surface: "paper",
    },
  },
);

function Alert({
  className,
  variant,
  surface,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant, surface }), className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-accent",
        className,
      )}
      {...props}
    />
  );
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-pretty text-sm text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-accent",
        className,
      )}
      {...props}
    />
  );
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2.5 inset-e-3", className)}
      {...props}
    />
  );
}

interface InlineAlertProps {
  message?: string | null;
  surface?: "paper" | "card";
  compact?: boolean;
  className?: string;
}

function InlineAlert({
  message,
  surface = "paper",
  compact = false,
  className,
}: InlineAlertProps) {
  return (
    <div role="alert" aria-atomic="true">
      {message ? (
        <div
          data-slot="inline-alert"
          className={cn(
            "flex items-start gap-2 rounded-xl border border-accent leading-relaxed text-foreground",
            surface === "card" ? "bg-card" : "bg-paper",
            compact ? "px-3 py-2 text-xs" : "px-3.5 py-2.5 text-sm",
            className,
          )}
        >
          <Icon
            icon={AlertCircleIcon}
            size={compact ? 16 : 18}
            className="mt-0.5 shrink-0 text-accent"
          />
          <span>{message}</span>
        </div>
      ) : null}
    </div>
  );
}

export { Alert, AlertTitle, AlertDescription, AlertAction, InlineAlert };
