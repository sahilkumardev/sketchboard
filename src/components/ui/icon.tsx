import { HugeiconsIcon } from "@hugeicons/react";
import type * as React from "react";

export type IconType = React.ComponentProps<typeof HugeiconsIcon>["icon"];

type IconProps = Omit<React.ComponentProps<typeof HugeiconsIcon>, "icon"> & {
  icon: IconType;
};

export function Icon({
  size = 18,
  strokeWidth = 1.5,
  "aria-hidden": ariaHidden,
  role,
  ...props
}: IconProps) {
  const hasAccessibleName = Boolean(
    props["aria-label"] || props["aria-labelledby"],
  );

  return (
    <HugeiconsIcon
      size={size}
      strokeWidth={strokeWidth}
      color="currentColor"
      aria-hidden={ariaHidden ?? (hasAccessibleName ? undefined : true)}
      role={role ?? (hasAccessibleName ? "img" : undefined)}
      {...props}
    />
  );
}
