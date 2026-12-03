"use client";

import "@/styles/globals.css";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background p-6 text-center text-foreground">
        <h1 className="font-semibold text-2xl">Application error</h1>
        <p className="max-w-md text-muted-foreground text-sm">
          A critical error stopped the app from loading.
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
          Reload
        </button>
      </body>
    </html>
  );
}
