"use client";

import {
  ArrowLeft02Icon,
  RefreshIcon,
  WifiConnected01Icon,
  WifiDisconnected01Icon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import { useOffline } from "next/offline";
import * as React from "react";

import { Icon } from "@/components/ui/icon";
import {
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
import { PwaStatusCard } from "@/pwa/components/pwa-status-card";

export function OfflinePageView() {
  const isOffline = useOffline();
  const sawOfflineRef = React.useRef(false);

  React.useEffect(() => {
    if (isOffline) {
      sawOfflineRef.current = true;
      return;
    }

    if (sawOfflineRef.current && window.location.pathname !== "/offline") {
      window.location.reload();
    }
  }, [isOffline]);

  return (
    <Status>
      <StatusDots />

      <StatusContent>
        <StatusVisual>
          <span className="inline-flex size-24 items-center justify-center rounded-3xl border border-border bg-card shadow-xs sm:size-28">
            <Icon
              icon={isOffline ? WifiDisconnected01Icon : WifiConnected01Icon}
              size={48}
              strokeWidth={2}
              className={isOffline ? "text-accent" : "text-foreground"}
            />
          </span>
        </StatusVisual>

        <StatusTitle>
          <StatusPrefix>{isOffline ? "You’re" : "Back"}</StatusPrefix>{" "}
          <StatusHighlight>{isOffline ? "offline" : "online"}</StatusHighlight>
        </StatusTitle>

        <StatusDescription>
          {isOffline
            ? "SketchBoard can’t reach the network right now. Your workspace will reconnect automatically as soon as your connection returns."
            : "Your connection is active. Return to your workspace or reload the current page."}
        </StatusDescription>

        <StatusMeta>
          {isOffline ? "Waiting for network connectivity…" : "Connection ready"}
        </StatusMeta>

        <StatusActions>
          <StatusButton
            variant="primary"
            className="gap-2"
            onClick={() => window.location.reload()}
          >
            <Icon icon={RefreshIcon} size={18} strokeWidth={2} />
            <span>Try again</span>
          </StatusButton>
          <Link href="/" className={statusActionClass("secondary", "gap-2")}>
            <Icon icon={ArrowLeft02Icon} size={18} strokeWidth={2} />
            <span>Back to workspace</span>
          </Link>
        </StatusActions>

        <div className="status-enter [animation-delay:350ms] mt-10 w-full text-start">
          <PwaStatusCard showOfflineLink={false} />
        </div>
      </StatusContent>
    </Status>
  );
}
