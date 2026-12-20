import { SocialLinkProps } from '@/versions/v2/types'
import Link from 'next/link'

const SocialLInk = ({ title, icon, path }: SocialLinkProps) => {
  if (!path) return null

  return (
    <Link
      href={path}
      target='_blank'
      rel='noopener noreferrer'
      aria-label={title ? `Visit my ${title} profile` : 'Social profile'}
      title={title}
      className='rounded-sm transition duration-300 ease-linear hover:drop-shadow-[2px_2px_1px_#EBEFF5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-moon'
    >
      {icon}
    </Link>
  )
}

export default SocialLInk
