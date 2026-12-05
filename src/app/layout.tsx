import type { Metadata, Viewport } from "next";

import "@/styles/globals.css";

import { FONT_CLASS_NAME } from "@/lib/fonts";
import { QueryProvider } from "@/providers/query-provider";
import {
  META_THEME_COLORS,
  ThemeProviderWrapper,
} from "@/providers/theme-provider-wrapper";

export const metadata: Metadata = {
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
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: META_THEME_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: META_THEME_COLORS.dark },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={FONT_CLASS_NAME} suppressHydrationWarning>
      <body>
        <ThemeProviderWrapper>
          <QueryProvider>{children}</QueryProvider>
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
