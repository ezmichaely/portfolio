"use client"

import { MotionConfig } from "framer-motion"
import type { ReactNode } from "react"

/**
 * Wraps v2 in MotionConfig so every framer-motion animation honours the
 * user's prefers-reduced-motion setting (transform animations are skipped,
 * opacity fades are kept).
 */
const MotionProvider = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
)

export default MotionProvider
