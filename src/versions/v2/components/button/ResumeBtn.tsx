"use client"

import { useReducedMotion } from "framer-motion"
import { ResumeBtnProps } from "@/versions/v2/types"
import MotionLink from "@/versions/v2/components/common/motion/MotionLink"

const ResumeBtn = ({ classnames }: ResumeBtnProps) => {
  const reduceMotion = useReducedMotion()

  return (
    <MotionLink
      href="/v2/pdf/EZ_MICHAEL_YUCOR_CV.pdf"
      className={classnames}
      rel="noopener noreferrer"
      download
      whileHover={reduceMotion ? undefined : { y: -1 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
    >
      RESUME / CV
    </MotionLink>
  )
}

export default ResumeBtn
