import {
  PWA_APP_NAME,
  PWA_NOTIFICATION_BADGE_PATH,
  PWA_NOTIFICATION_ICON_PATH,
} from "@/pwa/lib/constants";

export type PwaNotificationPermission = NotificationPermission | "unsupported";

export function isPushSupported(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return (
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

export function getNotificationPermission(): PwaNotificationPermission {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }

  return Notification.permission;
}

export function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let index = 0; index < rawData.length; index += 1) {
    outputArray[index] = rawData.charCodeAt(index);
  }

  return outputArray;
}

export async function showLocalPwaNotification(
  registration: ServiceWorkerRegistration,
  options?: {
    title?: string;
    body?: string;
    url?: string;
  },
): Promise<boolean> {
  if (!("Notification" in window)) {
    return false;
  }

  const permission =
    Notification.permission === "granted"
      ? "granted"
      : await Notification.requestPermission();

  if (permission !== "granted") {
    return false;
  }

  await registration.showNotification(options?.title ?? PWA_APP_NAME, {
    body:
      options?.body ?? "SketchBoard notifications are active on this device.",
    icon: PWA_NOTIFICATION_ICON_PATH,
    badge: PWA_NOTIFICATION_BADGE_PATH,
    data: {
      url: options?.url ?? "/",
    },
  });

  return true;
}
