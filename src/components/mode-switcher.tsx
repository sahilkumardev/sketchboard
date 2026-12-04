"use client";

import { useTheme } from "next-themes";
import * as React from "react";
import { cn } from "@/lib/utils";
import { META_THEME_COLORS } from "@/providers/theme-provider-wrapper";

export function ModeSwitcher({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"button">) {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  React.useEffect(() => {
    if (!mounted) return;

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        "content",
        isDark ? META_THEME_COLORS.dark : META_THEME_COLORS.light,
      );
    }
  }, [isDark, mounted]);

  const toggleTheme = React.useCallback(() => {
    setTheme(isDark ? "light" : "dark");
  }, [isDark, setTheme]);

  const renderIsDark = mounted ? isDark : false;

  return (
    <button
      tabIndex={0}
      onClick={toggleTheme}
      onKeyDown={(e) => e.key === "Enter" && toggleTheme()}
      className={cn(
        "flex items-center gap-3 w-full px-3 py-2.5 rounded-md cursor-pointer select-none",
        "bg-secondary hover:bg-secondary/80 transition-colors",
        className,
      )}
      {...props}
    >
      <span className="flex-1 text-sm font-medium text-foreground">
        Dark mode
      </span>

      <div
        className={cn(
          "relative w-9 h-5 rounded-full transition-colors duration-200 shrink-0 flex items-center",
          renderIsDark ? "bg-primary" : "bg-muted-foreground/40",
        )}
      >
        <span
          className={cn(
            "absolute size-4 rounded-full bg-white transition-all duration-200",
            renderIsDark ? "right-0.5" : "left-0.5",
          )}
        />
      </div>
    </button>
  );
}
