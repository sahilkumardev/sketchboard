import { LogoMark } from "@/components/ui/logo";
import { OfflineLoadingDescription } from "@/pwa/components/offline-loading-description";

export default function Loading() {
  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center bg-background px-6 text-foreground">
      <h1 className="sr-only">Loading SketchBoard</h1>

      <div className="status-enter flex flex-col items-center gap-4">
        <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-card shadow-xs">
          <LogoMark className="size-5 text-foreground" />
        </div>

        <progress
          aria-label="Loading workspace"
          className="sketchboard-loading-bar"
        />

        <p
          aria-hidden="true"
          className="font-mono text-xs tracking-wide text-muted-foreground"
        >
          <OfflineLoadingDescription />
        </p>
      </div>
    </main>
  );
}
