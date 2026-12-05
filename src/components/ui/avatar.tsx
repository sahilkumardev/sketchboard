"use client";

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { cn } from "cn";
import type * as React from "react";

import { Icon, type IconType } from "@/components/ui/icon";

function getInitials(name?: string | null, fallback?: string): string {
  const source = name?.trim() || fallback?.trim() || "";
  if (!source) {
    return "?";
  }

  const words = source.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return `${words[0][0] ?? ""}${words[1][0] ?? ""}`.toUpperCase();
}

const AVATAR_SIZE_CLASSES = {
  sm: "size-7 text-[11px]",
  md: "size-9 text-xs",
  default: "size-9 text-xs",
  lg: "size-11 text-sm",
} as const;

const AVATAR_SHAPE_CLASSES = {
  circle: "rounded-full",
  square: "rounded-xl",
} as const;

const ICON_SIZES = {
  sm: 14,
  md: 16,
  default: 16,
  lg: 20,
} as const;

function Avatar({
  className,
  size = "default",
  shape = "circle",
  active = false,
  ...props
}: AvatarPrimitive.Root.Props & {
  size?: "sm" | "md" | "default" | "lg";
  shape?: "circle" | "square";
  active?: boolean;
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      data-shape={shape}
      className={cn(
        "group/avatar relative inline-flex shrink-0 items-center justify-center overflow-hidden border",
        active
          ? "border-accent/45 bg-accent/10 text-accent"
          : "border-border-strong/50 bg-paper text-foreground",
        AVATAR_SHAPE_CLASSES[shape],
        AVATAR_SIZE_CLASSES[size],
        size === "sm" && shape === "square" && "rounded-lg",
        className,
      )}
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      referrerPolicy="no-referrer"
      className={cn(
        "aspect-square size-full object-cover outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10",
        className,
      )}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ...props
}: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center font-mono font-semibold tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute inset-e-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=md]/avatar:size-2.5 group-data-[size=md]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className,
      )}
      {...props}
    />
  );
}

interface EntityAvatarProps {
  src?: string | null;
  name?: string | null;
  fallbackText?: string;
  fallbackIcon?: IconType;
  size?: "sm" | "md" | "lg";
  shape?: "circle" | "square";
  active?: boolean;
  className?: string;
}

function EntityAvatar({
  src,
  name,
  fallbackText,
  fallbackIcon,
  size = "md",
  shape = "square",
  active = false,
  className,
}: EntityAvatarProps) {
  const hasLabel = Boolean(name?.trim() || fallbackText?.trim());

  return (
    <Avatar
      size={size}
      shape={shape}
      active={active}
      className={cn(src && "border-transparent", className)}
    >
      {src ? <AvatarImage src={src} alt="" /> : null}
      <AvatarFallback>
        {hasLabel ? (
          getInitials(name, fallbackText)
        ) : fallbackIcon ? (
          <Icon
            icon={fallbackIcon}
            size={ICON_SIZES[size]}
            strokeWidth={1.75}
          />
        ) : (
          "?"
        )}
      </AvatarFallback>
    </Avatar>
  );
}

export { Avatar, AvatarImage, AvatarFallback, AvatarBadge, EntityAvatar };
