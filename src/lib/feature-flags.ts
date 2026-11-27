import { IS_PRODUCTION } from "@/lib/utils";

/**
 * Feature stages: the single place that decides what ships.
 *
 *  "stable"  Shipped. Enabled in every environment.
 *  "beta"    Under development. Enabled in development and test, blocked in
 *            production builds (UI hidden, server actions refuse to run).
 *  "off"     Disabled everywhere (kill switch).
 *
 * Shipping a beta feature means changing its stage to "stable". Nothing else.
 */
export type FeatureStage = "stable" | "beta" | "off";

export const FEATURE_STAGES = {
  // Stable
  allBoards: "stable",
  recentBoards: "stable",
  trashBoards: "stable",

  // Beta (development only)
  sharedBoards: "beta",
  starredBoards: "beta",
  boardCollections: "beta",
  realtimePresence: "beta",
  organizationCreation: "beta",
} as const satisfies Record<string, FeatureStage>;

export type FeatureKey = keyof typeof FEATURE_STAGES;

function getStage(feature: FeatureKey): FeatureStage {
  return FEATURE_STAGES[feature];
}

export function isBetaFeature(feature: FeatureKey): boolean {
  return getStage(feature) === "beta";
}

export function isFeatureEnabled(feature: FeatureKey): boolean {
  switch (getStage(feature)) {
    case "stable":
      return true;
    case "beta":
      return !IS_PRODUCTION;
    case "off":
      return false;
  }
}

export class FeatureDisabledError extends Error {
  readonly feature: FeatureKey;

  constructor(feature: FeatureKey) {
    super(`Feature "${feature}" is not available in this environment.`);
    this.name = "FeatureDisabledError";
    this.feature = feature;
  }
}

export function assertFeatureEnabled(feature: FeatureKey): void {
  if (!isFeatureEnabled(feature)) {
    throw new FeatureDisabledError(feature);
  }
}
