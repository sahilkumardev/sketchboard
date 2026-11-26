import Image from "next/image";

import { Logo } from "@/components/logo";

export function AuthContainer({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative min-h-dvh w-full overflow-hidden">
      <Image
        src="/assets/auth.avif"
        alt="Auth background"
        fill
        sizes="100vw"
        loading="eager"
        aria-hidden="true"
        className="pointer-events-none hidden select-none object-cover object-left lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] bg-white/55 backdrop-blur-md mask-[linear-gradient(to_right,transparent_0%,black_30%)] lg:block"
      />

      <div className="relative z-10 grid min-h-dvh w-full grid-cols-1 lg:grid-cols-3">
        <section className="flex min-h-dvh flex-col justify-between px-8 py-9 sm:px-10 lg:col-start-3">
          <div className="self-end">
            <Logo variant="boxed" />
          </div>

          <div className="mx-auto my-auto w-full max-w-sm py-8">
            {children}
            <span />
          </div>

          <footer className="flex items-center justify-between pt-5 text-sm text-muted-foreground">
            <Logo hideIcon size="md" />
            <p className="font-mono tracking-tight">@SketchBoard</p>
          </footer>
        </section>
      </div>
    </main>
  );
}
