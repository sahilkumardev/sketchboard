import type { ComponentProps, CSSProperties } from "react";

import { cn } from "@/lib/utils";

const SPLIT_MASK_STYLE: CSSProperties = {
  maskImage:
    "linear-gradient(to bottom, black 0%, black 44%, transparent 44%, transparent 56%, black 56%, black 100%)",
  WebkitMaskImage:
    "linear-gradient(to bottom, black 0%, black 44%, transparent 44%, transparent 56%, black 56%, black 100%)",
};

const DOTS_BACKGROUND_STYLE: CSSProperties = {
  backgroundImage:
    "radial-gradient(circle, currentColor 1.25px, transparent 1.25px)",
  backgroundSize: "24px 24px",
  maskImage:
    "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(0, 0, 0, 0.35) 0%, black 55%, transparent 100%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(0, 0, 0, 0.35) 0%, black 55%, transparent 100%)",
};

export type StatusActionVariant = "primary" | "secondary";

export function getErrorDigest(error: unknown): string | undefined {
  if (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof error.digest === "string"
  ) {
    return error.digest;
  }

  return undefined;
}

export function statusActionClass(
  variant: StatusActionVariant = "primary",
  className?: string,
) {
  const base =
    "inline-flex cursor-pointer items-center justify-center rounded-full px-7 py-3 text-sm font-medium [-webkit-tap-highlight-color:transparent] transition-[color,background-color,border-color,scale] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground not-disabled:active:scale-[0.96] motion-reduce:transition-colors motion-reduce:not-disabled:active:scale-100 disabled:cursor-not-allowed disabled:opacity-50";

  const variants: Record<StatusActionVariant, string> = {
    primary:
      "bg-accent text-accent-foreground hover:bg-accent-hover focus-visible:bg-accent-hover",
    secondary:
      "border border-border bg-card text-foreground hover:border-border-strong hover:bg-paper focus-visible:border-border-strong focus-visible:bg-paper",
  };

  return cn(base, variants[variant], className);
}

export function Status({ className, ...props }: ComponentProps<"main">) {
  return (
    <main
      data-slot="status"
      className={cn(
        "relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-background px-6 py-16 text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function StatusDots({
  className,
  style,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      data-slot="status-dots"
      aria-hidden="true"
      style={{ ...DOTS_BACKGROUND_STYLE, ...style }}
      className={cn(
        "pointer-events-none absolute inset-0 text-border-strong/40",
        className,
      )}
      {...props}
    />
  );
}

export function StatusToolbar({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="status-toolbar"
      className={cn("absolute top-6 inset-e-6 z-20", className)}
      {...props}
    />
  );
}

export function StatusContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="status-content"
      className={cn(
        "relative z-10 flex w-full max-w-lg flex-col items-center text-center",
        className,
      )}
      {...props}
    />
  );
}

export function StatusVisual({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="status-visual"
      className={cn(
        "status-enter mb-6 flex items-center justify-center",
        className,
      )}
      {...props}
    />
  );
}

export function StatusTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      data-slot="status-title"
      className={cn(
        "status-enter [animation-delay:100ms] text-balance text-3xl tracking-tight sm:text-4xl",
        className,
      )}
      {...props}
    />
  );
}

export function StatusPrefix({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="status-prefix"
      className={cn("font-bold text-foreground", className)}
      {...props}
    />
  );
}

export function StatusHighlight({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      data-slot="status-highlight"
      className={cn("font-normal italic text-accent", className)}
      {...props}
    />
  );
}

export function StatusDescription({
  className,
  ...props
}: ComponentProps<"p">) {
  return (
    <p
      data-slot="status-description"
      className={cn(
        "status-enter [animation-delay:200ms] mt-3 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function StatusMeta({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="status-meta"
      className={cn(
        "status-enter [animation-delay:200ms] mt-4 max-w-full break-all rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function StatusActions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="status-actions"
      className={cn(
        "status-enter [animation-delay:300ms] mt-8 flex flex-wrap items-center justify-center gap-3",
        className,
      )}
      {...props}
    />
  );
}

interface StatusButtonProps extends ComponentProps<"button"> {
  variant?: StatusActionVariant;
}

export function StatusButton({
  variant = "primary",
  type = "button",
  className,
  ...props
}: StatusButtonProps) {
  return (
    <button
      data-slot="status-button"
      type={type}
      className={statusActionClass(variant, className)}
      {...props}
    />
  );
}

interface SplitDisplayCodeProps extends ComponentProps<"div"> {
  left: string;
  center: string;
  right: string;
}

export function SplitDisplayCode({
  left,
  center,
  right,
  className,
  ...props
}: SplitDisplayCodeProps) {
  return (
    <div
      data-slot="split-display-code"
      dir="ltr"
      aria-hidden="true"
      className={cn(
        "flex select-none items-center justify-center gap-1 text-[clamp(6.5rem,20vw,10.5rem)] leading-none font-black tracking-[-0.04em]",
        className,
      )}
      {...props}
    >
      <span className="text-foreground">{left}</span>
      <span style={SPLIT_MASK_STYLE} className="inline-block text-accent">
        {center}
      </span>
      <span className="text-foreground">{right}</span>
    </div>
  );
}

export function SplitCrashMark({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      data-slot="split-crash-mark"
      aria-hidden="true"
      viewBox="0 0 112 132"
      className={cn(
        "h-28 w-24 sm:h-36 sm:w-32 forced-colors:[&_path]:stroke-[Highlight] forced-colors:[&_rect]:fill-[CanvasText] forced-colors:[&_circle]:fill-[CanvasText]",
        className,
      )}
      fill="none"
      {...props}
    >
      <path
        d="M 20 57 L 20 48 A 36 34 0 0 1 92 48 L 92 57"
        stroke="var(--accent)"
        strokeWidth="20"
        strokeLinecap="butt"
      />
      <path
        d="M 92 75 L 92 84 A 36 34 0 0 1 20 84 L 20 75"
        stroke="var(--accent)"
        strokeWidth="20"
        strokeLinecap="butt"
      />
      <rect
        x="50"
        y="38"
        width="12"
        height="34"
        rx="6"
        fill="var(--foreground)"
      />
      <circle cx="56" cy="87" r="6.5" fill="var(--foreground)" />
    </svg>
  );
}

export function SplitLoadingMark({
  className,
  ...props
}: ComponentProps<"svg">) {
  return (
    <svg
      data-slot="split-loading-mark"
      aria-hidden="true"
      viewBox="0 0 112 112"
      className={cn(
        "size-24 animate-spin [animation-duration:1.4s] motion-reduce:[animation-duration:6s] sm:size-28 forced-colors:[&_path:first-of-type]:stroke-[Highlight] forced-colors:[&_path:last-of-type]:stroke-[CanvasText]",
        className,
      )}
      fill="none"
      {...props}
    >
      <path
        d="M 19.13 46.81 A 38 38 0 0 1 92.87 46.81"
        stroke="var(--accent)"
        strokeWidth="18"
        strokeLinecap="butt"
      />
      <path
        d="M 92.87 65.19 A 38 38 0 0 1 19.13 65.19"
        stroke="var(--foreground)"
        strokeWidth="18"
        strokeLinecap="butt"
      />
    </svg>
  );
}
