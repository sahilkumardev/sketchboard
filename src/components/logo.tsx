import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";

import { cn } from "@/lib/utils";

const logoVariants = cva(
  "flex items-center w-fit gap-2.5 select-none font-machine outline-none",
  {
    variants: {
      size: {
        sm: "[&_svg]:size-4 text-sm",
        md: "[&_svg]:size-5 text-base",
        lg: "[&_svg]:size-7 text-lg",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

const iconWrapperVariants = cva("flex shrink-0 items-center justify-center", {
  variants: {
    variant: {
      default: "text-foreground",
      boxed:
        "rounded-md border border-primary/20 bg-primary/10 p-1.5 text-primary",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type LogoProps = React.ComponentProps<"div"> &
  VariantProps<typeof logoVariants> &
  VariantProps<typeof iconWrapperVariants> & {
    hideIcon?: boolean;
    hideLabel?: boolean;
    redirect?: boolean;
    href?: string;
  };

export function Logo({
  className,
  size,
  variant,
  hideIcon = false,
  hideLabel = false,
  redirect = true,
  href = "/",
  ...props
}: LogoProps) {
  const inner = (
    <div
      className={cn(
        logoVariants({ size }),
        redirect && "cursor-pointer",
        className,
      )}
      {...props}
    >
      {!hideIcon && (
        <span className={cn(iconWrapperVariants({ variant }))}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            aria-hidden="true"
          >
            <title>Sketchboard</title>
            <path d="M4.10785e-06 14.2908C4.10785e-06 19.3706 4.10785e-06 19.2674 4.10785e-06 19.2674L4.76299 23.9817L9.64112 23.9941L9.63893 19.2428L4.83829 19.2528L4.87266 14.2961L4.10785e-06 14.2908Z" />
            <path d="M0.10474 9.70496C0.10474 4.62521 0.10474 4.7284 0.10474 4.7284L4.86772 0.0140815L9.74586 0.00170898L9.74366 4.75303L4.94303 4.74297L4.97739 9.69966L0.104736 9.70496H0.10474Z" />
            <path d="M24 9.70325C24 4.62351 24 4.72669 24 4.72669L19.237 0.0123726L14.3589 0L14.3611 4.75132L19.1617 4.74126L19.1274 9.69795L24 9.70325Z" />
            <path d="M23.8965 14.2968C23.8965 19.3765 23.8965 19.2733 23.8965 19.2733L19.1335 23.9876L14.2554 24L14.2576 19.2487L19.0582 19.2587L19.0238 14.3021L23.8965 14.2968Z" />
            <path d="M6.72168 11.8789L12.0534 6.57391L17.3889 11.8825L12.0273 17.2412L6.72168 11.8789Z" />
          </svg>
        </span>
      )}

      {!hideLabel && (
        <p className="flex flex-col leading-none">
          <span className="font-semibold tracking-tight">Sketch</span>
          <span className="text-[11px] text-muted-foreground">Board</span>
        </p>
      )}
    </div>
  );

  if (redirect) {
    return (
      <Link href={href} className="w-fit outline-none">
        {inner}
      </Link>
    );
  }

  return inner;
}
