"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { fadeUp, staggerContainer } from "@/versions/v2/lib/motion"

type StaggerProps = {
  children: ReactNode
  className?: string
  /** Delay between each child in seconds. */
  stagger?: number
  delay?: number
  once?: boolean
  amount?: number
}

/**
 * Parent container that reveals its children one after another when it
 * scrolls into view. Pair it with <StaggerItem>.
 */
export const Stagger = ({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  once = true,
  amount = 0.2,
}: StaggerProps) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="show"
    viewport={{ once, amount }}
    variants={staggerContainer(stagger, delay)}
  >
    {children}
  </motion.div>
)

type StaggerItemProps = {
  children: ReactNode
  className?: string
  y?: number
}

export const StaggerItem = ({ children, className, y = 18 }: StaggerItemProps) => (
  <motion.div className={className} variants={fadeUp(y)}>
    {children}
  </motion.div>
)
