"use client";

import {
  CheckmarkCircle02Icon,
  Download01Icon,
  PlusSignSquareIcon,
  Share05Icon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { usePwa } from "@/pwa/lib/use-pwa";

export function PwaInstallPrompt() {
  const {
    isStandalone,
    isIOS,
    canPromptInstall,
    installStatus,
    installStatusMessage,
    installApp,
  } = usePwa();

  const isInstalling = installStatus === "installing";

  return (
    <div className="space-y-3">
      {isStandalone ? (
        <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper px-3 py-1 text-xs font-medium text-foreground">
          <Icon icon={CheckmarkCircle02Icon} size={14} strokeWidth={2} />
          <span>Installed on this device</span>
        </div>
      ) : null}

      {!isStandalone && canPromptInstall ? (
        <Button
          type="button"
          variant="accent"
          size="default"
          aria-disabled={isInstalling ? "true" : undefined}
          onClick={() => {
            if (!isInstalling) {
              void installApp();
            }
          }}
        >
          <Icon icon={Download01Icon} size={18} strokeWidth={2} />
          <span>{isInstalling ? "Installing…" : "Install SketchBoard"}</span>
        </Button>
      ) : null}

      {!isStandalone && !canPromptInstall && isIOS ? (
        <div className="rounded-xl border border-border bg-paper px-3.5 py-3 text-xs leading-relaxed text-muted-foreground">
          <p className="font-medium text-foreground">
            Install on iPhone or iPad
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-1 text-pretty">
            <span>Tap Share</span>
            <Icon
              icon={Share05Icon}
              size={14}
              strokeWidth={2}
              className="text-foreground"
            />
            <span>in Safari, then select</span>
            <span className="inline-flex items-center gap-1 font-medium text-foreground">
              <Icon icon={PlusSignSquareIcon} size={14} strokeWidth={2} />
              Add to Home Screen
            </span>
            <span>.</span>
          </p>
        </div>
      ) : null}

      <output className="block text-xs text-muted-foreground empty:hidden">
        {installStatusMessage}
      </output>
    </div>
  );
}
