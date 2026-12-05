import { cn } from "cn";

interface SpinnerProps {
  className?: string;
  label?: string;
}

export function Spinner({ className, label }: SpinnerProps) {
  const classes = cn(
    "inline-block size-4 shrink-0 animate-spin rounded-full border-2 border-current/25 border-t-current motion-reduce:[animation-duration:6s]",
    className,
  );

  if (label) {
    return (
      <output data-slot="spinner" aria-label={label} className={classes} />
    );
  }

  return <span data-slot="spinner" aria-hidden="true" className={classes} />;
}
