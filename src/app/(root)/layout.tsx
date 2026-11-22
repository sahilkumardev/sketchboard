import ReactLenis from "lenis/react";

import { MaxWidthWrapper } from "@/components/max-width-wrapper";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ReactLenis root>
      <MaxWidthWrapper>
        <div />
        {children}
      </MaxWidthWrapper>
    </ReactLenis>
  );
}
