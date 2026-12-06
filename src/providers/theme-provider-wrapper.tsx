"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import * as React from "react";

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#0a0a0a",
} as const;

export function useThemeToggle() {
  const { resolvedTheme, systemTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const toggleTheme = React.useCallback(() => {
    const target = isDark ? "light" : "dark";
    setTheme(target === systemTheme ? "system" : target);
  }, [isDark, setTheme, systemTheme]);

  return { isDark, toggleTheme };
}

export function ThemeProviderWrapper({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      enableColorScheme
      {...props}
    >
      <ThemeSync />
      <ThemeShortcut />
      {children}
    </NextThemesProvider>
  );
}

function ThemeSync() {
  const { theme, resolvedTheme } = useTheme();

  React.useEffect(() => {
    const activeTheme = resolvedTheme === "dark" ? "dark" : "light";
    const isSystem = !theme || theme === "system";

    for (const meta of document.querySelectorAll('meta[name="color-scheme"]')) {
      meta.setAttribute("content", isSystem ? "light dark" : activeTheme);
    }

    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      const media = meta.getAttribute("media");

      if (isSystem && media?.includes("light")) {
        meta.setAttribute("content", META_THEME_COLORS.light);
      } else if (isSystem && media?.includes("dark")) {
        meta.setAttribute("content", META_THEME_COLORS.dark);
      } else {
        meta.setAttribute("content", META_THEME_COLORS[activeTheme]);
      }
    }
  }, [resolvedTheme, theme]);

  return null;
}

function ThemeShortcut() {
  const { toggleTheme } = useThemeToggle();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.isComposing) {
        return;
      }

      if (
        (e.key === "d" || e.key === "D" || e.code === "KeyD") &&
        e.altKey &&
        e.shiftKey &&
        !e.metaKey &&
        !e.ctrlKey
      ) {
        if (
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement ||
          (e.target instanceof HTMLElement &&
            (e.target.isContentEditable ||
              e.target.closest('[role="textbox"]') !== null))
        ) {
          return;
        }

        e.preventDefault();
        toggleTheme();
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [toggleTheme]);

  return null;
}
