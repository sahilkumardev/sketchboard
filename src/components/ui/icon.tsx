import { HugeiconsIcon } from "@hugeicons/react";
import type * as React from "react";

export type IconType = React.ComponentProps<typeof HugeiconsIcon>["icon"];

type IconProps = Omit<React.ComponentProps<typeof HugeiconsIcon>, "icon"> & {
  icon: IconType;
};

export function Icon({ size = 18, strokeWidth = 1.5, ...props }: IconProps) {
  return (
    <HugeiconsIcon
      size={size}
      strokeWidth={strokeWidth}
      color="currentColor"
      aria-hidden="true"
      {...props}
    />
  );
}
