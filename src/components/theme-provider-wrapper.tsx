"use client"

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"
import * as React from "react"

const THEME_HOTKEY = "m"

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false

  return (
    target.isContentEditable ||
    target.closest(
      'input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="textbox"]'
    ) !== null
  )
}

function ThemeHotkey() {
  const { resolvedTheme, setTheme } = useTheme()

  const resolvedThemeRef = React.useRef(resolvedTheme)

  React.useEffect(() => {
    resolvedThemeRef.current = resolvedTheme
  }, [resolvedTheme])

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat || event.isComposing) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key.toLowerCase() !== THEME_HOTKEY) return
      if (isEditableTarget(event.target)) return

      const current = resolvedThemeRef.current
      if (!current) return

      setTheme(current === "dark" ? "light" : "dark")
    }

    window.addEventListener("keydown", onKeyDown, { capture: true })
    return () => {
      window.removeEventListener("keydown", onKeyDown, { capture: true })
    }
  }, [setTheme])

  return null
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
      {...props}
    >
      <ThemeHotkey />
      {children}
    </NextThemesProvider>
  )
}
