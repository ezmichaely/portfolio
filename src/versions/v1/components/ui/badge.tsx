import * as React from "react";
import { cn } from "@/versions/v1/lib/utils";

function Badge({ className, ...props }: React.ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-blues-light/40 bg-blues-light/10 px-2.5 py-0.5 font-inter text-[11px] font-semibold uppercase tracking-wide text-blues-dark",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
