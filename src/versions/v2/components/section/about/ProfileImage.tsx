import Image from 'next/image'
import { profileImage } from '@/versions/v2/assets/image'
import { Badge } from '@/versions/v2/components/ui/badge'
import Badges, { badgeClass } from '@/versions/v2/components/section/about/Badges'

const floating = 'absolute z-50 hidden md:block lg:hidden xl:block'

const floatingBadges = [
  { label: '+ Responsive Design', pos: 'top-12 -left-20' },
  { label: '+ Creative Design', pos: 'top-40 -left-24' },
  { label: '+ Problem Solver', pos: 'top-72 -left-12' },
  { label: '+ Cross-Browser Compatibility', pos: 'top-12 -right-24' },
  { label: '+ Attention to Details', pos: 'top-48 -right-28' },
  { label: '+ Search Engine Optimization (SEO)', pos: 'top-[21rem] -right-24' },
]

const ProfileImage = () => {
  return (
    <div className='flex h-full w-full flex-col items-start justify-center'>
      <div className='flex w-full items-start justify-center'>
        <div className='relative aspect-[400/419] w-full max-w-[370px] sm:max-w-[400px]'>
          <Image
            src={profileImage}
            alt="EZ Michael Yucor's portrait"
            sizes='(max-width: 640px) 370px, 400px'
            className='relative z-20 h-full w-full object-contain'
          />
          <div className='absolute bottom-0 left-0 z-10 aspect-square w-full rounded-full bg-sun' />

          {floatingBadges.map(({ label, pos }) => (
            <div key={label} className={`${floating} ${pos}`}>
              <Badge variant="outline" className={badgeClass}>{label}</Badge>
            </div>
          ))}
        </div>
      </div>

      <div className='mt-8 block md:hidden lg:block xl:hidden'>
        <Badges />
      </div>
    </div>
  )
}

export default ProfileImage
