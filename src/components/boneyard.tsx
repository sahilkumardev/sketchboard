"use client";

import "@/bones/registry";

import {
  BoneSuspense,
  type BoneSuspenseProps,
  configureBoneyard,
  Skeleton,
  type SkeletonProps,
} from "boneyard-js/react";

// Keep SketchBoard light/dark monochrome defaults synchronized even when
// registry.ts has not yet been regenerated with runtime defaults.
configureBoneyard({
  color: "#f4f4f4",
  darkColor: "#171717",
  animate: "shimmer",
  shimmerColor: "#fafafa",
  darkShimmerColor: "#232323",
  speed: "1.8s",
  shimmerAngle: 110,
  transition: 200,
});

export function BoneyardSkeleton(props: SkeletonProps) {
  return <Skeleton {...props} />;
}

export function BoneyardSuspense(props: BoneSuspenseProps) {
  return <BoneSuspense {...props} />;
}
