import type { ReactNode } from "react";

import { ThemeProviderWrapper } from "@/providers/theme-provider-wrapper";

export default function PagesLayout({ children }: { children: ReactNode }) {
  return <ThemeProviderWrapper>{children}</ThemeProviderWrapper>;
}
