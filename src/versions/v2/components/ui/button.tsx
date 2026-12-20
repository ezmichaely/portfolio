import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/versions/v2/lib/utils";

export const buttonVariants = cva("font-markpro transition-colors", {
  variants: {
    variant: {
      live: "rounded border border-blues-light bg-blues-light px-3 py-2 text-white hover:bg-white hover:text-mirage-dark",
      outline:
        "rounded border border-blues-light bg-transparent px-3 py-2 text-blues-light hover:bg-blues-light hover:text-white",
      resume:
        "rounded-xl border-2 border-blues-light bg-blues-dark px-6 py-4 uppercase tracking-wider hover:bg-blues-light",
      submit:
        "w-full rounded-lg bg-submit p-2 text-center text-2xl font-bold tracking-widest text-white duration-500 ease-out hover:bg-reverse",
    },
  },
  defaultVariants: { variant: "live" },
});

type ButtonVariants = VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  ...props
}: React.ComponentProps<"button"> & ButtonVariants) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export function ButtonLink({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof Link> & ButtonVariants) {
  return <Link className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export function ButtonAnchor({
  className,
  variant,
  ...props
}: React.ComponentProps<"a"> & ButtonVariants) {
  return <a className={cn(buttonVariants({ variant }), className)} {...props} />;
}
