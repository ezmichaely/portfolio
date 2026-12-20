import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/versions/v4/lib/twMerge"

const buttonVariants = cva(
  "clip-btn inline-flex items-center justify-center gap-2 font-display font-bold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun",
  {
    variants: {
      variant: {
        solid: "bg-sun text-void hover:bg-cyan",
        outline: "border border-cyan/50 bg-transparent text-lightWhite hover:border-sun hover:text-sun",
      },
    },
    defaultVariants: {
      variant: "solid",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant }), className)} {...props} />
  )
)
Button.displayName = "Button"

export { Button, buttonVariants }
