import * as React from "react";
import { cn } from "@/versions/v2/lib/utils";

export function Badge({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-full border border-blues-dark bg-blues-light/20 px-3 py-1 font-inter text-xs font-medium uppercase text-blues-dark",
        className,
      )}
      {...props}
    />
  );
}
