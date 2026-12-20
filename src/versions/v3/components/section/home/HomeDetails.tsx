import HomeTypeWriter from './HomeTypeWriter'
import { ResumeBtn, SocialLInk } from '@/versions/v3/components'
import { socialLinks } from '@/versions/v3/constants'

const resumeBtnCss = 'relative flex items-center justify-center whitespace-nowrap py-2 text-lg font-bold uppercase tracking-widest text-moon'

const HomeDetails = () => {
  return (
    <div className='order-2 z-40 col-span-2 h-full bg-darkBlue pb-32 lg:order-1 lg:col-span-1 lg:bg-transparent lg:pb-0'>
      <div className='flex h-full w-full flex-col items-start justify-center gap-y-8 py-8 pl-[1rem] lg:pl-[2rem] xl:pl-[4rem]'>
        <div className='w-full space-y-4 text-center lg:text-left'>
          <h1 className='whitespace-nowrap font-poppins text-5xl font-bold text-lightWhite lg:text-6xl'> Hi there 👋, I am </h1>
          <h1 className='font-poppins text-6xl font-bold text-sun lg:text-7xl xl:whitespace-nowrap'> EZ Michael Yucor </h1>
          <h4 className='whitespace-nowrap font-robotoSlab text-4xl font-bold text-lightWhite'> <HomeTypeWriter /> </h4>
        </div>

        <div className='flex w-full items-center justify-center gap-4 lg:justify-start'>
          {socialLinks.map((data) => (
            <SocialLInk key={data.title} title={data.title} path={data.path} icon={data.icon} />
          ))}
        </div>

        <div className='flex w-full items-center justify-center lg:justify-start'>
          <div className='w-fit cursor-pointer bg-sun px-8 font-robotoSlab font-bold text-moon [clip-path:polygon(0_16px,16px_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%)] hover:bg-sun/90'>
            <ResumeBtn classnames={resumeBtnCss} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomeDetails
