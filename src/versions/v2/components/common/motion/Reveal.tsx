"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { easeOutExpo } from "@/versions/v2/lib/motion"

type RevealProps = {
  children: ReactNode
  className?: string
  /** Seconds to wait before playing. */
  delay?: number
  duration?: number
  /** Vertical travel in px (transform only, never layout). */
  y?: number
  once?: boolean
  amount?: number
}

/**
 * Fades and slides its children up the first time they scroll into view.
 * Only transform/opacity are animated, so it never shifts layout.
 */
const Reveal = ({
  children,
  className,
  delay = 0,
  duration = 0.6,
  y = 24,
  once = true,
  amount = 0.2,
}: RevealProps) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once, amount }}
    transition={{ duration, ease: easeOutExpo, delay }}
  >
    {children}
  </motion.div>
)

export default Reveal
