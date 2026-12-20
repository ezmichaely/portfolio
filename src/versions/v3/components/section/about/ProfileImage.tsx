import Image from 'next/image'
import { Badge } from '@/versions/v3/components/ui/badge'
import Badges from '@/versions/v3/components/section/about/Badges'

const floatingBadges = [
  { label: '+ Responsive Design', position: 'top-12 -left-20' },
  { label: '+ Problem Solver', position: 'top-72 -left-12' },
  { label: '+ Cross-Browser Compatibility', position: 'top-12 -right-24' },
  { label: '+ Attention to Details', position: 'top-48 -right-28' },
  { label: '+ Search Engine Optimization (SEO)', position: 'top-[21rem] -right-24' },
]

const ProfileImage = () => {
  return (
    <div className="flex h-full w-full flex-col items-start justify-center">
      <div className="flex w-full items-start justify-center">
        <div className="relative aspect-[3/4] w-[300px] sm:w-[380px]">
          <Image
            src="/img/about-cyber.jpg" width={900} height={1194}
            alt="Portrait of EZ Michael Yucor"
            className="clip-corner relative z-20 h-auto w-full border border-cyan/40 shadow-[0_20px_50px_-20px_rgba(255,43,214,.45)]"
            sizes="(min-width: 640px) 400px, 370px"
            priority
          />

          {floatingBadges.map(({ label, position }) => (
            <div key={label} className={`absolute z-50 hidden md:block lg:hidden xl:block ${position}`}>
              <Badge variant="hud">{label}</Badge>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 block md:hidden lg:block xl:hidden">
        <Badges />
      </div>
    </div>
  )
}

export default ProfileImage
