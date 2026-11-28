import type { Metadata, Viewport } from "next"

import "@/styles/globals.css"

import { PwaRegistrar } from "@/components/pwa-registrar"
import { fontVariables } from "@/lib/fonts"
import { cn } from "@/lib/utils"

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: "SketchSpace",
    template: "%s | SketchSpace",
  },
  description:
    "Local-first infinite whiteboard with cloud workspaces that sync across devices.",
  openGraph: {
    type: "website",
    siteName: "SketchSpace",
    title: "SketchSpace — Local-First Infinite Whiteboard",
    description:
      "Sketch instantly in your browser or sync boards and images privately across devices.",
    images: [{ url: "/icons/icon-512.png", width: 512, height: 512 }],
  },
  twitter: {
    card: "summary",
    title: "SketchSpace",
    description:
      "Local-first infinite whiteboard with cloud workspaces that sync across devices.",
    images: ["/icons/icon-512.png"],
  },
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
