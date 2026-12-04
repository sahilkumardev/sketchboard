import Image from "next/image";
import type { ReactNode } from "react";

import { Logo } from "@/components/ui/logo";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-dvh w-full overflow-hidden bg-background">
      <Image
        src="/assets/auth.avif"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        aria-hidden="true"
        className="pointer-events-none hidden object-cover object-left rtl:object-right lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 inset-e-0 hidden w-[46%] bg-background/95 backdrop-blur-md mask-[linear-gradient(to_right,transparent_0%,black_26%)] rtl:mask-[linear-gradient(to_left,transparent_0%,black_26%)] lg:block"
      />

      <div className="relative z-10 grid min-h-dvh w-full grid-cols-1 lg:grid-cols-3">
        <div className="flex min-h-dvh flex-col justify-between px-6 py-8 sm:px-10 lg:col-start-3">
          <div className="self-end">
            <Logo variant="boxed" />
          </div>

          <div className="mx-auto my-auto w-full max-w-sm py-8">{children}</div>

          <footer className="flex items-center justify-between gap-4 pt-5 text-sm text-muted-foreground">
            <Logo hideIcon size="md" />
            <p className="font-mono tracking-tight">@SketchBoard</p>
          </footer>
        </div>
      </div>
    </main>
  );
}
