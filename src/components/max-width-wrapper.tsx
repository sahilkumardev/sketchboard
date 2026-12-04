import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type MaxWidthWrapperProps = ComponentPropsWithoutRef<"div"> & {
  as?: "div" | "main" | "section";
};

export function MaxWidthWrapper({
  as = "div",
  children,
  className,
  ...props
}: MaxWidthWrapperProps) {
  const Component = as;

  return (
    <Component
      className={cn("relative mx-auto max-w-screen-2xl", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
