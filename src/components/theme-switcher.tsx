"use client";

import { cn } from "cn";
import * as React from "react";

import { useThemeToggle } from "@/providers/theme-provider-wrapper";

export function ThemeSwitcher({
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
        "flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-2.5 text-start [-webkit-tap-highlight-color:transparent] transition-colors duration-150 ease-out hover:border-border-strong hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-50",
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
          "flex h-5 w-9 shrink-0 items-center rounded-full border px-0.5 forced-colors:border-[ButtonText]",
          mounted &&
            "transition-[background-color,border-color] duration-150 ease-out motion-reduce:transition-none",
          renderIsDark
            ? "border-transparent bg-primary"
            : "border-border-strong bg-paper",
        )}
      >
        <span
          className={cn(
            "size-3.5 rounded-full forced-colors:bg-[ButtonText]",
            mounted &&
              "transition-transform duration-150 ease-out motion-reduce:transition-none",
            renderIsDark
              ? "translate-x-4 rtl:-translate-x-4 bg-primary-foreground"
              : "translate-x-0 bg-foreground",
          )}
        />
      </span>
    </button>
  );
}
