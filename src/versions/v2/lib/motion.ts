import type { Variants } from "framer-motion"

/** Snappy ease-out curve shared by v2 animations. */
export const easeOutExpo = [0.22, 1, 0.36, 1] as const

/** Gentle curve for scroll reveals: no hard snap at the start. */
export const easeSoft = [0.33, 1, 0.68, 1] as const

export const fadeUp = (y = 14): Variants => ({
  hidden: { opacity: 0, y },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easeSoft },
  },
})

export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
})
