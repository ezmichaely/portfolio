import type * as React from "react";
import { cn } from "@/versions/v1/lib/utils";

/** Shared page section: full-width band with a centred max-width content column. */
export function Section({
  className,
  contentClassName,
  children,
  ...props
}: React.ComponentProps<"section"> & { contentClassName?: string }) {
  return (
    <section className={cn("w-full scroll-mt-24 lg:min-h-[calc(100vh_-_96px)]", className)} {...props}>
      <div
        className={cn(
          "mx-auto flex w-full max-w-screen-2xl flex-col items-center justify-start gap-y-6 px-6 lg:gap-y-16 lg:px-14",
          contentClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}

/** Section heading, rendered as `h2` because the page `h1` lives in the hero. */
export function SectionTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "text-center font-markpro text-4xl font-bold uppercase sm:text-5xl lg:text-6xl",
        className,
      )}
      {...props}
    />
  );
}
