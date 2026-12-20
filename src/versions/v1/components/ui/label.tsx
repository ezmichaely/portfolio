import * as React from "react";
import { cn } from "@/versions/v1/lib/utils";

function Label({ className, ...props }: React.ComponentPropsWithoutRef<"label">) {
  return (
    <label
      className={cn("font-inter text-sm font-semibold tracking-wide text-mirage-dark", className)}
      {...props}
    />
  );
}

export { Label };
