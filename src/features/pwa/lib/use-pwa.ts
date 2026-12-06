"use client";

import * as React from "react";

import type { PwaNotificationPermission } from "@/pwa/lib/push";

export type PwaServiceWorkerStatus =
  | "unsupported"
  | "registering"
  | "ready"
  | "updating"
  | "update-ready"
  | "error";

export type PwaInstallStatus =
  | "idle"
  | "installing"
  | "installed"
  | "canceled"
  | "error";

export type PwaInstallMethod =
  | "installed"
  | "web-install"
  | "beforeinstallprompt"
  | "ios-manual"
  | "browser";

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export interface PwaContextValue {
  isOffline: boolean;
  isStandalone: boolean;
  isIOS: boolean;
  canPromptInstall: boolean;
  installMethod: PwaInstallMethod;
  installStatus: PwaInstallStatus;
  installStatusMessage: string;
  swStatus: PwaServiceWorkerStatus;
  swError: string | null;
  hasUpdate: boolean;
  isNotificationSupported: boolean;
  notificationPermission: PwaNotificationPermission;
  installApp: () => Promise<void>;
  applyUpdate: () => void;
  checkForUpdates: () => Promise<void>;
  clearOfflineCache: () => Promise<void>;
  sendTestNotification: () => Promise<boolean>;
}

export const PwaContext = React.createContext<PwaContextValue | null>(null);

export function usePwa(): PwaContextValue {
  const context = React.useContext(PwaContext);
  if (!context) {
    throw new Error("usePwa must be used within a PwaProvider.");
  }

  return context;
}

export function detectStandaloneMode(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: window-controls-overlay)").matches ||
    nav.standalone === true ||
    document.referrer.startsWith("android-app://")
  );
}

export function detectIOSDevice(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const win = window as Window & { MSStream?: unknown };
  const ua = window.navigator.userAgent;
  const isLegacyIOS = /iPad|iPhone|iPod/.test(ua);
  const isIPadOS =
    window.navigator.platform === "MacIntel" &&
    window.navigator.maxTouchPoints > 1;

  return (isLegacyIOS || isIPadOS) && !win.MSStream;
}

export function detectWebInstallSupport(): boolean {
  if (typeof window === "undefined" || typeof Navigator === "undefined") {
    return false;
  }

  const navProto = Navigator.prototype as Navigator & {
    install?: unknown;
  };
  return typeof navProto.install === "function";
}
