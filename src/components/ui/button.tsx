import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

import { Spinner } from "@/components/ui/spinner";

const baseButtonVariants = cva(
  [
    "inline-flex max-w-full cursor-pointer items-center justify-center border text-center font-medium tracking-[-0.01em]",
    "[-webkit-tap-highlight-color:transparent]",
    "transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out",
    "motion-reduce:transition-[color,background-color,border-color,box-shadow]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground forced-colors:focus-visible:outline-[Highlight]",
    "disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.125em]",
  ],
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow-xs forced-colors:border-[ButtonText] not-disabled:not-data-disabled:not-aria-disabled:hover:bg-primary/90",
        accent:
          "border-transparent bg-accent text-accent-foreground shadow-xs forced-colors:border-[ButtonText] not-disabled:not-data-disabled:not-aria-disabled:hover:bg-accent-hover",
        secondary:
          "border-border-strong/60 bg-card text-foreground shadow-xs forced-colors:border-[ButtonText] not-disabled:not-data-disabled:not-aria-disabled:hover:border-foreground/30 border-dashed not-disabled:not-data-disabled:not-aria-disabled:hover:bg-paper",
        outline:
          "border-border-strong bg-transparent text-foreground forced-colors:border-[ButtonText] not-disabled:not-data-disabled:not-aria-disabled:hover:border-foreground/70 not-disabled:not-data-disabled:not-aria-disabled:hover:bg-paper",
        ghost:
          "border-transparent bg-transparent text-foreground not-disabled:not-data-disabled:not-aria-disabled:hover:bg-paper forced-colors:not-disabled:not-data-disabled:not-aria-disabled:hover:border-[ButtonText]",
        destructive:
          "border-accent/40 bg-accent/10 text-accent shadow-xs forced-colors:border-[ButtonText] not-disabled:not-data-disabled:not-aria-disabled:hover:bg-accent/15",
        link: "border-transparent bg-transparent text-foreground underline decoration-border-strong underline-offset-4 not-disabled:not-data-disabled:not-aria-disabled:hover:text-accent not-disabled:not-data-disabled:not-aria-disabled:hover:decoration-accent",
      },
      size: {
        sm: "min-h-10 gap-1.5 rounded-lg px-3.5 py-2 text-sm",
        default: "min-h-10 gap-2 rounded-xl px-5 py-2 text-sm",
        lg: "min-h-11 gap-2 rounded-xl px-6 py-2.5 text-base",
        "icon-sm": "size-10 shrink-0 rounded-lg p-0 text-sm",
        icon: "size-10 shrink-0 rounded-xl p-0 text-sm",
        "icon-lg": "size-11 shrink-0 rounded-xl p-0 text-base",
      },
      pill: {
        false: "",
        true: "rounded-full px-7 py-3",
      },
      static: {
        false:
          "motion-safe:not-disabled:not-data-disabled:not-aria-disabled:active:scale-[0.96]",
        true: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      pill: false,
      static: false,
    },
  },
);

type ButtonVariantProps = VariantProps<typeof baseButtonVariants>;

export type ButtonVariant = NonNullable<ButtonVariantProps["variant"]>;
export type ButtonSize = NonNullable<ButtonVariantProps["size"]>;

export function buttonVariants({
  className,
  ...props
}: ButtonVariantProps & { className?: string } = {}) {
  return cn(baseButtonVariants(props), className);
}

export type ButtonProps = ComponentProps<typeof ButtonPrimitive> &
  ButtonVariantProps & {
    loading?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  pill,
  static: isStatic,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const variantClasses = buttonVariants({
    variant,
    size,
    pill,
    static: isStatic,
  });

  const resolvedClassName =
    typeof className === "function"
      ? (state: ButtonPrimitive.State) => cn(variantClasses, className(state))
      : cn(variantClasses, className);

  return (
    <ButtonPrimitive
      data-slot="button"
      className={resolvedClassName}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Spinner /> : null}
      {children}
    </ButtonPrimitive>
  );
}
