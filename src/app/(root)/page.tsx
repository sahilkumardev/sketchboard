import { ThemeSwitcher } from "@/components/theme-switcher";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6">
      <h1 className="text-2xl font-semibold tracking-tight">SketchBoard</h1>
      <div className="w-full max-w-xs">
        <ThemeSwitcher />
      </div>

      <div className="flex items-center gap-4">
        <Button variant="primary">Start learning</Button>
        <Button variant="secondary">View curriculum</Button>
      </div>
    </main>
  );
}
