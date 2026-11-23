import type { Metadata } from "next"

import "@/styles/globals.css"

import { ThemeProviderWrapper } from "@/components/theme-provider-wrapper"
import { inter, mono } from "@/lib/fonts"
import { SerwistProvider } from "@/lib/swerist-provider"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Sketchspace",
  description: "A whiteboard with workspaces that sync across your devices.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-inter leading-normal font-normal tracking-wide antialiased",
        mono.variable,
        inter.variable
      )}
    >
      <body>
        <SerwistProvider swUrl="/serwist/sw.js">
          <ThemeProviderWrapper
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProviderWrapper>
        </SerwistProvider>
      </body>
    </html>
  )
}
