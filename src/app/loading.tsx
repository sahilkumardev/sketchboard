import { Loader } from "@/components/ui/loader";

export function GlobalLoading() {
  return (
    <div className="flex items-center gap-6">
      <Loader className="h-6 w-8" />
      <Loader className="h-10 w-14" />
      <Loader className="h-16 w-20" />
    </div>
  );
}
