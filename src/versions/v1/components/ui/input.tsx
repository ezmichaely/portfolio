import * as React from "react";
import { cn } from "@/versions/v1/lib/utils";

function Input({ className, type, ...props }: React.ComponentPropsWithoutRef<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-lg border-2 border-blues-light/40 bg-white px-4 py-2 font-inter text-base text-mirage-dark shadow-sm transition-colors placeholder:text-mirage-dark/60 focus-visible:border-blues-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blues-light/40 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-600",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
