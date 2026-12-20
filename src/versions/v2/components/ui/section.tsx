import * as React from "react";
import { cn } from "@/versions/v2/lib/utils";

/** Shared page section: full-width band with a centred max-width content column. */
export function Section({
  className,
  contentClassName,
  children,
  ...props
}: React.ComponentProps<"section"> & { contentClassName?: string }) {
  return (
    <section className={cn("w-screen lg:min-h-[calc(100vh_-_96px)]", className)} {...props}>
      <div
        className={cn(
          "mx-auto flex w-full max-w-screen-2xl flex-col items-center justify-start gap-y-6 px-6 duration-200 ease-linear lg:gap-y-16 lg:px-14",
          contentClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function SectionTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <div className="flex flex-col justify-center text-center font-markpro text-5xl font-bold lg:text-6xl">
      <h1 className={className} {...props} />
    </div>
  );
}
