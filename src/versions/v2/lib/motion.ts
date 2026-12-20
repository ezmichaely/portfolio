import type { Variants } from "framer-motion"

/** Snappy ease-out curve shared by v2 animations. */
export const easeOutExpo = [0.22, 1, 0.36, 1] as const

export const fadeUp = (y = 20): Variants => ({
  hidden: { opacity: 0, y },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOutExpo },
  },
})

export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
})
