"use client";

import { useOffline } from "next/offline";
import * as React from "react";

import { PWA_SW_MESSAGE_TYPES } from "@/pwa/lib/constants";
import {
  getNotificationPermission,
  isPushSupported,
  type PwaNotificationPermission,
  showLocalPwaNotification,
} from "@/pwa/lib/push";
import {
  type BeforeInstallPromptEvent,
  detectIOSDevice,
  detectStandaloneMode,
  detectWebInstallSupport,
  PwaContext,
  type PwaContextValue,
  type PwaInstallMethod,
  type PwaInstallStatus,
  type PwaServiceWorkerStatus,
} from "@/pwa/lib/use-pwa";

interface NavigatorWithInstall extends Navigator {
  install?: () => Promise<void>;
}

export function PwaProvider({ children }: { children: React.ReactNode }) {
  const isOffline = useOffline();

  const [isStandalone, setIsStandalone] = React.useState(false);
  const [isIOS, setIsIOS] = React.useState(false);
  const [supportsWebInstall, setSupportsWebInstall] = React.useState(false);
  const [deferredPrompt, setDeferredPrompt] =
    React.useState<BeforeInstallPromptEvent | null>(null);
  const [installStatus, setInstallStatus] =
    React.useState<PwaInstallStatus>("idle");
  const [installStatusMessage, setInstallStatusMessage] = React.useState("");

  const [swStatus, setSwStatus] =
    React.useState<PwaServiceWorkerStatus>("registering");
  const [swError, setSwError] = React.useState<string | null>(null);
  const [waitingWorker, setWaitingWorker] =
    React.useState<ServiceWorker | null>(null);

  const [isNotificationSupported, setIsNotificationSupported] =
    React.useState(false);
  const [notificationPermission, setNotificationPermission] =
    React.useState<PwaNotificationPermission>("unsupported");

  const registrationRef = React.useRef<ServiceWorkerRegistration | null>(null);
  const shouldReloadOnControllerChangeRef = React.useRef(false);

  React.useEffect(() => {
    setIsStandalone(detectStandaloneMode());
    setIsIOS(detectIOSDevice());
    setSupportsWebInstall(detectWebInstallSupport());

    const pushSupported = isPushSupported();
    setIsNotificationSupported(pushSupported);
    setNotificationPermission(getNotificationPermission());

    const standaloneQuery = window.matchMedia("(display-mode: standalone)");
    const wcoQuery = window.matchMedia(
      "(display-mode: window-controls-overlay)",
    );

    const handleDisplayModeChange = () => {
      setIsStandalone(detectStandaloneMode());
    };

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setInstallStatus("idle");
      setInstallStatusMessage("");
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
      setInstallStatus("installed");
      setInstallStatusMessage("SketchBoard was installed.");
    };

    standaloneQuery.addEventListener("change", handleDisplayModeChange);
    wcoQuery.addEventListener("change", handleDisplayModeChange);
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      standaloneQuery.removeEventListener("change", handleDisplayModeChange);
      wcoQuery.removeEventListener("change", handleDisplayModeChange);
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  React.useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      setSwStatus("unsupported");
      return;
    }

    let cancelled = false;
    let activeRegistration: ServiceWorkerRegistration | undefined;

    const handleControllerChange = () => {
      if (shouldReloadOnControllerChangeRef.current) {
        shouldReloadOnControllerChangeRef.current = false;
        window.location.reload();
      }
    };

    const trackInstallingWorker = (worker: ServiceWorker) => {
      worker.addEventListener("statechange", () => {
        if (cancelled) {
          return;
        }

        if (
          worker.state === "installed" &&
          navigator.serviceWorker.controller
        ) {
          setWaitingWorker(worker);
          setSwStatus("update-ready");
        } else if (worker.state === "activated") {
          setWaitingWorker(null);
          setSwStatus("ready");
        }
      });
    };

    const handleUpdateFound = () => {
      const installing = activeRegistration?.installing;
      if (installing) {
        trackInstallingWorker(installing);
      }
    };

    navigator.serviceWorker.addEventListener(
      "controllerchange",
      handleControllerChange,
    );

    async function registerServiceWorker() {
      try {
        const registration = await navigator.serviceWorker.register(
          new URL("@/pwa/lib/service-worker.ts", import.meta.url),
          {
            scope: "/",
            updateViaCache: "none",
          },
        );

        if (cancelled) {
          return;
        }

        activeRegistration = registration;
        registrationRef.current = registration;

        if (registration.waiting) {
          setWaitingWorker(registration.waiting);
          setSwStatus("update-ready");
        } else {
          setSwStatus("ready");
        }

        if (registration.installing) {
          trackInstallingWorker(registration.installing);
        }

        registration.addEventListener("updatefound", handleUpdateFound);
      } catch (error) {
        if (cancelled) {
          return;
        }
        setSwStatus("error");
        setSwError(
          error instanceof Error
            ? error.message
            : "Unable to register service worker.",
        );
      }
    }

    void registerServiceWorker();

    return () => {
      cancelled = true;
      navigator.serviceWorker.removeEventListener(
        "controllerchange",
        handleControllerChange,
      );
      activeRegistration?.removeEventListener("updatefound", handleUpdateFound);
    };
  }, []);

  const canPromptInstall =
    !isStandalone && (supportsWebInstall || deferredPrompt !== null);

  let installMethod: PwaInstallMethod = "browser";
  if (isStandalone) {
    installMethod = "installed";
  } else if (supportsWebInstall) {
    installMethod = "web-install";
  } else if (deferredPrompt !== null) {
    installMethod = "beforeinstallprompt";
  } else if (isIOS) {
    installMethod = "ios-manual";
  }

  const installApp = React.useCallback(async () => {
    if (installStatus === "installing") {
      return;
    }

    setInstallStatus("installing");
    setInstallStatusMessage("");

    try {
      const nav = window.navigator as NavigatorWithInstall;

      if (supportsWebInstall && typeof nav.install === "function") {
        // Call directly inside the click path to preserve transient user activation.
        await nav.install();
        setInstallStatus("installed");
        setInstallStatusMessage("SketchBoard was installed or opened.");
        return;
      }

      if (deferredPrompt) {
        const promptEvent = deferredPrompt;
        setDeferredPrompt(null);
        await promptEvent.prompt();
        const { outcome } = await promptEvent.userChoice;

        if (outcome === "accepted") {
          setInstallStatus("installed");
          setInstallStatusMessage("SketchBoard was installed.");
        } else {
          setInstallStatus("canceled");
          setInstallStatusMessage("Installation was canceled.");
        }
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setInstallStatus("canceled");
        setInstallStatusMessage(
          "Installation was canceled or could not complete.",
        );
      } else {
        setInstallStatus("error");
        setInstallStatusMessage("Installation could not start.");
      }
    }
  }, [deferredPrompt, installStatus, supportsWebInstall]);

  const applyUpdate = React.useCallback(() => {
    const waiting = waitingWorker ?? registrationRef.current?.waiting;
    if (!waiting) {
      return;
    }

    shouldReloadOnControllerChangeRef.current = true;
    waiting.postMessage({ type: PWA_SW_MESSAGE_TYPES.SKIP_WAITING });
  }, [waitingWorker]);

  const checkForUpdates = React.useCallback(async () => {
    const registration = registrationRef.current;
    if (!registration) {
      return;
    }

    setSwStatus((current) =>
      current === "update-ready" ? current : "updating",
    );
    setSwError(null);

    try {
      await registration.update();
      if (registration.waiting) {
        setWaitingWorker(registration.waiting);
        setSwStatus("update-ready");
      } else if (!registration.installing) {
        setSwStatus("ready");
      }
    } catch (error) {
      setSwStatus("error");
      setSwError(
        error instanceof Error
          ? error.message
          : "Unable to check for app updates.",
      );
    }
  }, []);

  const clearOfflineCache = React.useCallback(async () => {
    const activeWorker =
      registrationRef.current?.active ?? navigator.serviceWorker?.controller;

    if (activeWorker) {
      activeWorker.postMessage({ type: PWA_SW_MESSAGE_TYPES.CLEAR_CACHES });
      return;
    }

    if ("caches" in window) {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.startsWith("sketchboard-"))
          .map((name) => caches.delete(name)),
      );
    }
  }, []);

  const sendTestNotification = React.useCallback(async () => {
    if (!isNotificationSupported) {
      return false;
    }

    const registration =
      registrationRef.current ?? (await navigator.serviceWorker.ready);
    const shown = await showLocalPwaNotification(registration);
    setNotificationPermission(getNotificationPermission());
    return shown;
  }, [isNotificationSupported]);

  const value = React.useMemo<PwaContextValue>(
    () => ({
      isOffline,
      isStandalone,
      isIOS,
      canPromptInstall,
      installMethod,
      installStatus,
      installStatusMessage,
      swStatus,
      swError,
      hasUpdate: waitingWorker !== null || swStatus === "update-ready",
      isNotificationSupported,
      notificationPermission,
      installApp,
      applyUpdate,
      checkForUpdates,
      clearOfflineCache,
      sendTestNotification,
    }),
    [
      applyUpdate,
      canPromptInstall,
      checkForUpdates,
      clearOfflineCache,
      installApp,
      installMethod,
      installStatus,
      installStatusMessage,
      isIOS,
      isNotificationSupported,
      isOffline,
      isStandalone,
      notificationPermission,
      sendTestNotification,
      swError,
      swStatus,
      waitingWorker,
    ],
  );

  return <PwaContext.Provider value={value}>{children}</PwaContext.Provider>;
}
