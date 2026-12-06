"use client";

import { WifiDisconnected01Icon } from "@hugeicons/core-free-icons";
import { useOffline } from "next/offline";
import * as React from "react";

import { Icon } from "@/components/ui/icon";

export function OfflineBanner() {
  const isOffline = useOffline();
  const wasOfflineRef = React.useRef(false);
  const [liveAnnouncement, setLiveAnnouncement] = React.useState("");

  React.useEffect(() => {
    if (isOffline) {
      wasOfflineRef.current = true;
      setLiveAnnouncement(
        "You are offline. You can keep creating wireframes locally; cloud sync will resume when you reconnect.",
      );
      return;
    }

    if (wasOfflineRef.current) {
      wasOfflineRef.current = false;
      setLiveAnnouncement("Connection restored. You are back online.");
    }
  }, [isOffline]);

  return (
    <>
      <output className="sr-only">{liveAnnouncement}</output>

      {isOffline ? (
        <div
          aria-live="off"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-[max(1rem,env(safe-area-inset-left))] pe-[max(1rem,env(safe-area-inset-right))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <div className="pointer-events-auto flex max-w-md items-center gap-2.5 rounded-xl border border-border-strong bg-card/95 px-3.5 py-2.5 text-sm text-foreground shadow-sm backdrop-blur-md">
            <Icon
              icon={WifiDisconnected01Icon}
              size={18}
              strokeWidth={2}
              className="shrink-0 text-accent"
            />
            <p className="text-pretty leading-snug">
              <span className="font-semibold">Offline</span>
              <span className="text-muted-foreground">
                {" "}
                — drawing locally; sync resumes when reconnected.
              </span>
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
