"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useThemeToggle } from "@/providers/theme-provider-wrapper";

export function ModeSwitcher({
  className,
  onClick,
  ...props
}: React.ComponentPropsWithoutRef<"button">) {
  const { isDark, toggleTheme } = useThemeToggle();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const renderIsDark = mounted ? isDark : false;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={renderIsDark}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) {
          toggleTheme();
        }
      }}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-md border border-border bg-card px-3 py-2.5 text-left select-none transition-colors hover:border-border-strong hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
        className,
      )}
      {...props}
    >
      <span className="flex-1 text-sm font-medium text-foreground">
        Dark mode
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "flex h-5 w-9 shrink-0 items-center rounded-full border px-0.5 transition-colors duration-200 motion-reduce:transition-none forced-colors:border-[ButtonText]",
          renderIsDark
            ? "border-transparent bg-primary"
            : "border-border-strong bg-paper",
        )}
      >
        <span
          className={cn(
            "size-3.5 rounded-full transition-transform duration-200 motion-reduce:transition-none forced-colors:bg-[ButtonText]",
            renderIsDark
              ? "translate-x-4 bg-primary-foreground"
              : "translate-x-0 bg-foreground",
          )}
        />
      </span>
    </button>
  );
}
