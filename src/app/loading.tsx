import { Loop as Loader } from "loading-dev";

export default function Loading() {
  return (
    <main className="flex min-h-svh items-center justify-center">
      <Loader />
    </main>
  );
}
