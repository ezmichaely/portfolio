"use client"

import Link from "next/link"
import { motion } from "framer-motion"

/** next/link with framer-motion props (whileHover, whileTap, ...). */
const MotionLink = motion.create(Link)

export default MotionLink
