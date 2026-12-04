"use client";

import { useEffect } from "react";
import "@/styles/globals.css";
import {
  SplitCrashMark,
  Status,
  StatusActions,
  StatusButton,
  StatusContent,
  StatusDescription,
  StatusDots,
  StatusHighlight,
  StatusMeta,
  StatusPrefix,
  StatusTitle,
  StatusVisual,
  statusActionClass,
} from "@/components/ui/status";
import { ThemeProviderWrapper } from "@/providers/theme-provider-wrapper";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="m-0 bg-background font-sans text-foreground antialiased">
        <ThemeProviderWrapper>
          <Status role="alert">
            <StatusDots />
            <StatusContent>
              <StatusVisual>
                <SplitCrashMark />
              </StatusVisual>

              <StatusTitle>
                <StatusPrefix>SketchBoard</StatusPrefix>{" "}
                <StatusHighlight>Stopped Responding</StatusHighlight>
              </StatusTitle>

              <StatusDescription>
                A critical error interrupted the app shell. Reload SketchBoard
                to recover or return to your workspace.
              </StatusDescription>

              {error.digest ? (
                <StatusMeta>Ref: {error.digest}</StatusMeta>
              ) : null}

              <StatusActions>
                <StatusButton variant="primary" onClick={reset}>
                  Reload SketchBoard
                </StatusButton>
                <a href="/" className={statusActionClass("secondary")}>
                  Back to Workspace
                </a>
              </StatusActions>
            </StatusContent>
          </Status>
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
