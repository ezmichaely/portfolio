"use client"

import { useReducedMotion } from "framer-motion"
import { SocialLinkProps } from '@/versions/v2/types'
import MotionLink from '@/versions/v2/components/common/motion/MotionLink'

const SocialLInk = ({ title, icon, path }: SocialLinkProps) => {
  const reduceMotion = useReducedMotion()

  if (!path) return null

  return (
    <MotionLink
      href={path}
      target='_blank'
      rel='noopener noreferrer'
      aria-label={title ? `Visit my ${title} profile` : 'Social profile'}
      title={title}
      whileHover={reduceMotion ? undefined : { y: -3, scale: 1.06 }}
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className='rounded-sm transition duration-300 ease-linear hover:drop-shadow-[2px_2px_1px_#EBEFF5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-moon'
    >
      {icon}
    </MotionLink>
  )
}

export default SocialLInk
