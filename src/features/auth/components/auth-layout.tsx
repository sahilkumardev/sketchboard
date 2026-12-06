import Image from "next/image";
import type { ReactNode } from "react";

import { Logo } from "@/components/ui/logo";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="sketchboard-light-surface relative min-h-dvh w-full overflow-hidden bg-white dark:bg-white">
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
        className="pointer-events-none absolute inset-y-0 inset-e-0 hidden w-[46%] bg-white/95 backdrop-blur-md mask-[linear-gradient(to_right,transparent_0%,black_26%)] rtl:mask-[linear-gradient(to_left,transparent_0%,black_26%)] lg:block"
      />

      <div className="relative z-10 grid min-h-dvh w-full grid-cols-1 lg:grid-cols-3">
        <div className="flex min-h-dvh flex-col justify-between px-6 py-8 sm:px-10 lg:col-start-3 bg-white text-black">
          <div className="md:self-end">
            <Logo variant="default" size="lg" />
          </div>

          <div className="mx-auto my-auto w-full max-w-sm py-8">{children}</div>

          <p className="tracking-wide font-medium text-sm text-muted-foreground md:self-end">
            @SketchBoard
          </p>
        </div>
      </div>
    </main>
  );
}
