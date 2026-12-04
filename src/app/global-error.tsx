"use client";

import { useEffect } from "react";
import "@/styles/globals.css";
import {
  getErrorDigest,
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
import { geistMono, geistSans } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { ThemeProviderWrapper } from "@/providers/theme-provider-wrapper";

interface GlobalErrorProps {
  error: unknown;
  retry: () => void;
}

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  const digest = getErrorDigest(error);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html
      lang="en"
      className={cn("antialiased", geistSans.variable, geistMono.variable)}
      suppressHydrationWarning
    >
      <body className="m-0 bg-background font-sans text-foreground antialiased">
        <title>Critical Error | SketchBoard</title>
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

              {digest ? <StatusMeta>Ref: {digest}</StatusMeta> : null}

              <StatusActions>
                <StatusButton variant="primary" onClick={() => retry()}>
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
