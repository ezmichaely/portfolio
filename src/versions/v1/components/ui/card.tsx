import * as React from "react";
import { cn } from "@/versions/v1/lib/utils";

function Card({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("w-full rounded border border-blues-light bg-white p-4", className)} {...props} />;
}

export { Card };
