import * as React from "react";
import { cn } from "@/versions/v2/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("w-full rounded border border-blues-light bg-white p-4", className)}
      {...props}
    />
  );
}
