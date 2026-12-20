import * as React from "react";
import { cn } from "@/versions/v1/lib/utils";

function Textarea({ className, ...props }: React.ComponentPropsWithoutRef<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-[140px] w-full resize-y rounded-lg border-2 border-blues-light/40 bg-white px-4 py-3 font-inter text-base text-mirage-dark shadow-sm transition-colors placeholder:text-mirage-dark/60 focus-visible:border-blues-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blues-light/40 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-600",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
