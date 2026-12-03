import type { Metadata } from "next";

import "@/styles/globals.css";
import { geistMono, geistSans } from "@/lib/fonts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    default: "SketchBoard",
    template: "%s | SketchBoard",
  },
  description:
    "Infinite-canvas workspace for diagrams, architecture, and rough ideas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("antialiased", geistSans.variable, geistMono.variable)}
    >
      <body>{children}</body>
    </html>
  );
}
