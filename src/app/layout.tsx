import type { Metadata } from "next";
import "@/styles/globals.css";

import { inter, mono } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { ThemeWrapperProvider } from "@/providers/theme-wrapper-provider";

export const metadata: Metadata = {
  title: "Sketchspace",
  description: "A whiteboard with workspaces that sync across your devices.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-inter leading-normal font-normal tracking-wide antialiased",
        mono.variable,
        inter.variable,
      )}
    >
      <body>
        <ThemeWrapperProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeWrapperProvider>
      </body>
    </html>
  );
}
