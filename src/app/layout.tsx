import type { Metadata, Viewport } from "next"

import "@/styles/globals.css"

import { PwaRegistrar } from "@/components/pwa-registrar"
import { fontVariables } from "@/lib/fonts"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Sketchspace",
  description: "A whiteboard with workspaces that sync across your devices.",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SketchSpace",
  },
}

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("leading-normal font-normal antialiased", fontVariables)}
    >
      <body>
        {children}
        <PwaRegistrar />
      </body>
    </html>
  )
}
