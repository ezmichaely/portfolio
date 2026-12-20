import * as React from "react"

import { cn } from "@/versions/v2/lib/utils"

const Label = React.forwardRef<HTMLLabelElement, React.ComponentPropsWithoutRef<"label">>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "font-robotoSlab text-sm font-semibold uppercase tracking-wide text-darkBlue",
        className
      )}
      {...props}
    />
  )
)
Label.displayName = "Label"

export { Label }
