import * as React from "react"

import { cn } from "@/versions/v2/lib/utils"

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentPropsWithoutRef<"textarea">
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-[140px] w-full resize-y rounded-none border-2 border-darkBlue/30 bg-white px-4 py-3 font-poppins text-base text-moon shadow-sm transition-colors placeholder:text-moon/40 focus-visible:border-darkBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-lightWhite disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus-visible:ring-red-600",
      className
    )}
    {...props}
  />
))
Textarea.displayName = "Textarea"

export { Textarea }
