import { Suspense } from "react";

import {
  HomeAuthCard,
  HomeAuthCardFallback,
} from "@/components/home-auth-card";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Logo } from "@/components/ui/logo";
import { PwaStatusCard } from "@/pwa/components/pwa-status-card";

export default function Home() {
  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-lg space-y-6">
        <header className="space-y-3">
          <Logo variant="boxed" />
          <div className="space-y-1">
            <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
              Auth status preview
            </h1>
            <p className="text-pretty text-sm text-muted-foreground">
              Temporary home view for verifying Better Auth session state.
            </p>
          </div>
        </header>

        <ThemeSwitcher />

        <Suspense fallback={<HomeAuthCardFallback />}>
          <HomeAuthCard />
        </Suspense>

        <PwaStatusCard />
      </div>
    </main>
  );
}
