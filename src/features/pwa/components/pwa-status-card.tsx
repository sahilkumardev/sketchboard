"use client";

import {
  CheckmarkCircle02Icon,
  Delete02Icon,
  Notification01Icon,
  RefreshIcon,
  SmartPhone01Icon,
  WifiConnected01Icon,
  WifiDisconnected01Icon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import * as React from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PwaInstallPrompt } from "@/pwa/components/pwa-install-prompt";
import { usePwa } from "@/pwa/lib/use-pwa";

const SW_STATUS_LABELS = {
  unsupported: "Unsupported",
  registering: "Registering…",
  ready: "Active",
  updating: "Checking…",
  "update-ready": "Update ready",
  error: "Unavailable",
} as const;

const NOTIFICATION_LABELS = {
  granted: "Allowed",
  denied: "Blocked",
  default: "Not requested",
  unsupported: "Unsupported",
} as const;

export function PwaStatusCard({
  showOfflineLink = true,
}: {
  showOfflineLink?: boolean;
} = {}) {
  const {
    isOffline,
    isStandalone,
    isIOS,
    canPromptInstall,
    swStatus,
    swError,
    hasUpdate,
    isNotificationSupported,
    notificationPermission,
    applyUpdate,
    checkForUpdates,
    clearOfflineCache,
    sendTestNotification,
  } = usePwa();

  const [actionMessage, setActionMessage] = React.useState("");
  const [isBusy, setIsBusy] = React.useState(false);

  const badgeLabel = isStandalone
    ? "Installed"
    : canPromptInstall
      ? "Install ready"
      : "Web app";

  async function handleUpdateCheck() {
    if (isBusy) {
      return;
    }

    setIsBusy(true);
    setActionMessage("");
    try {
      if (hasUpdate) {
        applyUpdate();
        setActionMessage("Applying update…");
      } else {
        await checkForUpdates();
        setActionMessage("Checked for app updates.");
      }
    } finally {
      setIsBusy(false);
    }
  }

  async function handleClearCache() {
    if (isBusy) {
      return;
    }

    setIsBusy(true);
    setActionMessage("");
    try {
      await clearOfflineCache();
      setActionMessage("Offline asset cache refreshed.");
    } finally {
      setIsBusy(false);
    }
  }

  async function handleTestNotification() {
    if (isBusy) {
      return;
    }

    setIsBusy(true);
    setActionMessage("");
    try {
      const shown = await sendTestNotification();
      setActionMessage(
        shown
          ? "Test notification sent."
          : "Notifications require permission in browser settings.",
      );
    } catch {
      setActionMessage("Unable to send a test notification.");
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <article
      aria-labelledby="pwa-status-heading"
      className="w-full rounded-2xl border border-border bg-card p-6"
    >
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <h2
            id="pwa-status-heading"
            className="text-balance text-lg font-semibold tracking-tight text-foreground"
          >
            Progressive Web App
          </h2>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            Install SketchBoard as an app with built-in Next.js offline retry
            and service worker caching.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper px-2.5 py-1 text-xs font-medium text-foreground">
          <Icon
            icon={isStandalone ? CheckmarkCircle02Icon : SmartPhone01Icon}
            size={14}
            strokeWidth={2}
            className={canPromptInstall ? "text-accent" : "text-foreground"}
          />
          <span>{badgeLabel}</span>
        </span>
      </header>

      <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
          <dt className="text-xs font-medium text-muted-foreground">
            Connectivity
          </dt>
          <dd className="flex items-center gap-1.5 text-xs font-medium text-foreground">
            <Icon
              icon={isOffline ? WifiDisconnected01Icon : WifiConnected01Icon}
              size={14}
              strokeWidth={2}
              className={isOffline ? "text-accent" : "text-foreground"}
            />
            <span>{isOffline ? "Offline (auto-retry active)" : "Online"}</span>
          </dd>
        </div>

        <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
          <dt className="text-xs font-medium text-muted-foreground">
            Service worker
          </dt>
          <dd className="text-xs font-medium text-foreground">
            {SW_STATUS_LABELS[swStatus]}
          </dd>
        </div>

        <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
          <dt className="text-xs font-medium text-muted-foreground">
            Display mode
          </dt>
          <dd className="text-xs font-medium text-foreground">
            {isStandalone ? "Standalone app" : "Browser tab"}
          </dd>
        </div>

        <div className="min-w-0 space-y-1 rounded-xl border border-border bg-paper px-3.5 py-2.5">
          <dt className="text-xs font-medium text-muted-foreground">
            Notifications
          </dt>
          <dd className="text-xs font-medium text-foreground">
            {NOTIFICATION_LABELS[notificationPermission]}
          </dd>
        </div>
      </dl>

      {swError ? (
        <p role="alert" className="mt-4 text-xs text-accent">
          {swError}
        </p>
      ) : null}

      <footer className="mt-6 space-y-4">
        <PwaInstallPrompt />

        {!isStandalone && !canPromptInstall && !isIOS ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            You can install SketchBoard anytime from your browser’s address bar
            or app menu.
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            aria-disabled={
              isBusy || swStatus === "unsupported" ? "true" : undefined
            }
            onClick={() => {
              if (!isBusy && swStatus !== "unsupported") {
                void handleUpdateCheck();
              }
            }}
          >
            <Icon icon={RefreshIcon} size={16} strokeWidth={2} />
            <span>{hasUpdate ? "Reload to update" : "Check for updates"}</span>
          </Button>

          {isNotificationSupported &&
          (swStatus === "ready" || swStatus === "update-ready") ? (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              aria-disabled={isBusy ? "true" : undefined}
              onClick={() => {
                if (!isBusy) {
                  void handleTestNotification();
                }
              }}
            >
              <Icon icon={Notification01Icon} size={16} strokeWidth={2} />
              <span>Test notification</span>
            </Button>
          ) : null}

          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-disabled={isBusy ? "true" : undefined}
            onClick={() => {
              if (!isBusy) {
                void handleClearCache();
              }
            }}
          >
            <Icon icon={Delete02Icon} size={16} strokeWidth={2} />
            <span>Reset cache</span>
          </Button>

          {showOfflineLink ? (
            <Link
              href="/offline"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Offline fallback
            </Link>
          ) : null}
        </div>

        <output className="block text-xs text-muted-foreground empty:hidden">
          {actionMessage}
        </output>
      </footer>
    </article>
  );
}
