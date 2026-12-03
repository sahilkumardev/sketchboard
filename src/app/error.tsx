"use client";

import { useEffect } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="font-semibold text-2xl">Something went wrong</h1>
      <p className="max-w-md text-muted-foreground text-sm">
        An unexpected error occurred. You can try again, and if it keeps
        happening, reload the page.
      </p>
      {error.digest ? (
        <code className="text-muted-foreground text-xs">
          Error ID: {error.digest}
        </code>
      ) : null}
      <button
        className="rounded-md bg-foreground px-4 py-2 text-background text-sm"
        onClick={reset}
        type="button"
      >
        Try again
      </button>
    </main>
  );
}
