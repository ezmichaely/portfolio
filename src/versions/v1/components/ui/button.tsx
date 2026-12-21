import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/versions/v1/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-markpro font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        resume:
          "rounded-xl border-2 border-blues-light bg-blues-dark px-8 py-4 text-base uppercase tracking-wider text-white hover:bg-blues-light focus-visible:ring-blues-dark focus-visible:ring-offset-white",
        live:
          "min-h-[44px] rounded border border-blues-light bg-blues-light px-4 py-2 text-sm uppercase tracking-wide text-white hover:border-blues-dark hover:bg-blues-dark focus-visible:ring-blues-dark focus-visible:ring-offset-white",
        outline:
          "min-h-[44px] rounded border border-blues-light bg-transparent px-4 py-2 text-sm uppercase tracking-wide text-blues-light hover:bg-blues-light hover:text-white focus-visible:ring-blues-dark focus-visible:ring-offset-white",
        submit:
          "w-full rounded-lg bg-submit p-3 text-center text-xl font-bold tracking-widest text-white duration-500 ease-out hover:bg-reverse focus-visible:ring-mirage-dark focus-visible:ring-offset-accent",
      },
    },
    defaultVariants: { variant: "resume" },
  },
);

type ButtonProps = React.ComponentPropsWithoutRef<"a"> & VariantProps<typeof buttonVariants>;

/** Anchor styled as a button; use `buttonVariants` for other element types such as next/link or button. */
function Button({ className, variant, target, rel, ...props }: ButtonProps) {
  return (
    <a
      target={target}
      rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
