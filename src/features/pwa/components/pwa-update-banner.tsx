"use client";

import { Cancel01Icon, RefreshIcon } from "@hugeicons/core-free-icons";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { usePwa } from "@/pwa/lib/use-pwa";

export function PwaUpdateBanner() {
  const { hasUpdate, isOffline, applyUpdate } = usePwa();
  const [dismissed, setDismissed] = React.useState(false);

  React.useEffect(() => {
    if (!hasUpdate) {
      setDismissed(false);
    }
  }, [hasUpdate]);

  const showBanner = hasUpdate && !dismissed;

  return (
    <>
      <output className="sr-only">
        {hasUpdate ? "A new version of SketchBoard is ready to load." : ""}
      </output>

      {showBanner ? (
        <div
          className={cn(
            "pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-[max(1rem,env(safe-area-inset-left))] pe-[max(1rem,env(safe-area-inset-right))]",
            isOffline
              ? "pb-[calc(max(0.75rem,env(safe-area-inset-bottom))+4rem)]"
              : "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
          )}
        >
          <div className="pointer-events-auto flex w-full max-w-md flex-wrap items-center justify-between gap-3 rounded-xl border border-border-strong bg-card/95 px-3.5 py-2.5 text-sm text-foreground shadow-sm backdrop-blur-md">
            <div className="flex min-w-0 items-center gap-2.5">
              <Icon
                icon={RefreshIcon}
                size={18}
                strokeWidth={2}
                className="shrink-0 text-accent"
              />
              <p className="text-pretty leading-snug">
                <span className="font-semibold">Update available</span>
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={applyUpdate}
              >
                Reload to update
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Dismiss update notice"
                onClick={() => setDismissed(true)}
              >
                <Icon icon={Cancel01Icon} size={16} strokeWidth={2} />
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
