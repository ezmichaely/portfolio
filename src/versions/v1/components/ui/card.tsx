import * as React from "react";
import { cn } from "@/versions/v1/lib/utils";

function Card({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("w-full rounded-xl border border-blues-light/40 bg-white p-4 shadow-sm", className)}
      {...props}
    />
  );
}

export { Card };
