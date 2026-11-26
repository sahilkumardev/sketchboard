import type { Metadata } from "next";

import "@/styles/globals.css";

import { ThemeProviderWrapper } from "@/components/theme-provider-wrapper";
import { fontVariables } from "@/lib/fonts";
import { cn } from "@/lib/utils";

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
        "font-mono leading-normal font-normal antialiased",
        fontVariables,
      )}
    >
      <body>
        <ThemeProviderWrapper
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
