import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import type * as React from "react";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "block min-h-11 w-full min-w-0 rounded-xl border border-border-strong/60 bg-paper px-3.5 py-2 text-base text-foreground transition-[color,border-color,background-color] duration-150 outline-none placeholder:text-muted-foreground/70 sm:text-sm",
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        "hover:border-border-strong",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground forced-colors:focus-visible:outline-[Highlight]",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-accent",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
