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
        <title>Critical error | SketchBoard</title>
        <ThemeProviderWrapper>
          <Status>
            <StatusDots />
            <StatusContent>
              <StatusVisual>
                <SplitCrashMark />
              </StatusVisual>

              <div role="alert" className="flex flex-col items-center">
                <StatusTitle>
                  <StatusPrefix>SketchBoard</StatusPrefix>{" "}
                  <StatusHighlight>couldn’t load</StatusHighlight>
                </StatusTitle>

                <StatusDescription>
                  An unexpected error interrupted SketchBoard. Reload the page
                  or return to your workspace.
                </StatusDescription>
              </div>

              {digest ? <StatusMeta>Ref: {digest}</StatusMeta> : null}

              <StatusActions>
                <StatusButton variant="primary" onClick={() => retry()}>
                  Reload SketchBoard
                </StatusButton>
                <a href="/" className={statusActionClass("secondary")}>
                  Back to workspace
                </a>
              </StatusActions>
            </StatusContent>
          </Status>
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
