import type { Metadata, Viewport } from "next";

import "@/styles/globals.css";

import { geistMono, geistSans } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { QueryProvider } from "@/providers/query-provider";
import {
  META_THEME_COLORS,
  ThemeProviderWrapper,
} from "@/providers/theme-provider-wrapper";
import { OfflineBanner } from "@/pwa/components/offline-banner";
import { PwaProvider } from "@/pwa/components/pwa-provider";
import { PwaUpdateBanner } from "@/pwa/components/pwa-update-banner";
import { PWA_METADATA, PWA_VIEWPORT } from "@/pwa/lib/manifest";

export const metadata: Metadata = {
  ...PWA_METADATA,
  title: {
    default: "SketchBoard",
    template: "%s | SketchBoard",
  },
  description:
    "Infinite-canvas workspace for diagrams, architecture, and rough ideas.",
  other: {
    "text-scale": "scale",
  },
};

export const viewport: Viewport = {
  ...PWA_VIEWPORT,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: META_THEME_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: META_THEME_COLORS.dark },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("antialiased", geistSans.variable, geistMono.variable)}
      suppressHydrationWarning
    >
      <body>
        <ThemeProviderWrapper>
          <QueryProvider>
            <PwaProvider>
              <OfflineBanner />
              <PwaUpdateBanner />
              {children}
            </PwaProvider>
          </QueryProvider>
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
