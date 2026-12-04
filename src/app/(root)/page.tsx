import { ModeSwitcher } from "@/components/mode-switcher";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6">
      <h1 className="text-2xl font-semibold tracking-tight">SketchBoard</h1>
      <div className="w-full max-w-xs">
        <ModeSwitcher />
      </div>
    </main>
  );
}
