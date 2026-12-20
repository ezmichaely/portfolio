import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/versions/v1/lib/utils";

const buttonVariants = cva("inline-flex items-center justify-center font-markpro", {
  variants: {
    variant: {
      resume:
        "rounded-xl border-2 border-blues-light bg-blues-dark px-6 py-4 uppercase tracking-wider hover:bg-blues-light",
      live: "rounded border border-blues-light bg-blues-light px-3 py-2 text-white hover:bg-white hover:text-mirage-dark",
      outline:
        "rounded border border-blues-light bg-transparent px-3 py-2 text-blues-light hover:bg-blues-light hover:text-white",
      submit:
        "w-full rounded-lg bg-submit p-2 text-center text-2xl font-bold tracking-widest text-white duration-500 ease-out hover:bg-reverse",
    },
  },
  defaultVariants: { variant: "resume" },
});

type ButtonProps = React.ComponentPropsWithoutRef<"a"> & VariantProps<typeof buttonVariants>;

/** Anchor styled as a button; use `buttonVariants` for other element types such as next/link. */
function Button({ className, variant, ...props }: ButtonProps) {
  return <a className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export { Button, buttonVariants };
