import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center p-5">
      <div className="w-full max-w-md text-center">
        <h1 className="text-9xl font-extrabold tracking-tight text-primary">
          404
        </h1>
        <p className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </p>
        <p className="mt-4 text-base text-muted-foreground">
          The page or workspace you requested does not exist or you do not have
          access to it.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-4">
          <Button nativeButton={false} render={<Link href="/workspace" />}>
            Go to workspace
          </Button>
          <Button
            variant="ghost"
            nativeButton={false}
            render={<Link href="/" />}
          >
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}
