import type { ReactNode } from "react";

import {
  type FeatureKey,
  isBetaFeature,
  isFeatureEnabled,
} from "@/lib/feature-flags";

interface FeatureGateProps {
  feature: FeatureKey;
  fallback?: ReactNode;
  children: ReactNode;
}

export function FeatureGate({
  feature,
  fallback = null,
  children,
}: FeatureGateProps) {
  return isFeatureEnabled(feature) ? children : fallback;
}

export function BetaBadge({ feature }: { feature: FeatureKey }) {
  if (!isBetaFeature(feature)) {
    return null;
  }

  return (
    <span className="border border-dashed border-primary/40 bg-primary/10 px-1 py-0.5 text-[9px] font-semibold text-primary">
      BETA
    </span>
  );
}
