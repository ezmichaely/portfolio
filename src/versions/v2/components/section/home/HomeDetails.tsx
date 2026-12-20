import HomeTypeWriter from './HomeTypeWriter'
import { ResumeBtn, SocialLInk } from '@/versions/v2/components'
import { socialLinks } from '@/versions/v2/constants'
import { Stagger, StaggerItem } from '@/versions/v2/components/common/motion/Stagger'

const resumeBtnCss =
  'relative flex items-center justify-center whitespace-nowrap py-2 text-lg font-bold uppercase tracking-widest text-moon focus-visible:outline-none'

const HomeDetails = () => {
  return (
    <Stagger
      className='order-2 z-40 col-span-2 h-full bg-darkBlue pb-24 lg:order-1 lg:col-span-1 lg:bg-transparent lg:pb-0'
      stagger={0.1}
      amount={0.1}
    >
      <div className='flex h-full w-full flex-col items-start justify-center gap-y-8 px-4 py-10 sm:px-6 lg:px-0 lg:py-8 lg:pl-[2rem] xl:pl-[4rem]'>
        <div className='w-full space-y-4 text-center lg:text-left'>
          <StaggerItem>
            <p className='font-poppins text-2xl font-semibold text-lightWhite sm:text-3xl lg:text-5xl xl:text-6xl'>
              Hi there 👋, I am
            </p>
          </StaggerItem>
          <StaggerItem>
            <h1 className='font-poppins text-4xl font-bold text-sun xs:text-5xl sm:text-6xl lg:text-6xl xl:whitespace-nowrap xl:text-7xl'>
              EZ Michael Yucor
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p
              aria-hidden="true"
              className='min-h-[1.5em] whitespace-nowrap font-robotoSlab text-xl font-bold text-lightWhite xs:text-2xl sm:text-3xl lg:text-4xl'
            >
              <HomeTypeWriter />
            </p>
          </StaggerItem>
          <span className='sr-only'>Frontend Developer, Graphics Designer, UX Designer</span>
        </div>

        <StaggerItem className='flex w-full items-center justify-center gap-4 sm:gap-5 lg:justify-start'>
          {socialLinks.map((data) => (
            <SocialLInk key={data.title} title={data.title} path={data.path} icon={data.icon} />
          ))}
        </StaggerItem>

        <StaggerItem className='flex w-full items-center justify-center lg:justify-start'>
          <div className='w-fit cursor-pointer bg-sun px-8 font-robotoSlab font-bold text-moon transition-colors [clip-path:polygon(0_16px,16px_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%)] hover:bg-sun/90 focus-within:bg-sun/90 focus-within:ring-2 focus-within:ring-sun focus-within:ring-offset-2 focus-within:ring-offset-moon'>
            <ResumeBtn classnames={resumeBtnCss} />
          </div>
        </StaggerItem>
      </div>
    </Stagger>
  )
}

export default HomeDetails
