import * as React from "react"

import { cn } from "@/versions/v2/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentPropsWithoutRef<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex h-11 w-full rounded-none border-2 border-darkBlue/30 bg-white px-4 py-2 font-poppins text-base text-moon shadow-sm transition-colors placeholder:text-moon/40 focus-visible:border-darkBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-lightWhite disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus-visible:ring-red-600",
        className
      )}
      {...props}
    />
  )
)
Input.displayName = "Input"

export { Input }
