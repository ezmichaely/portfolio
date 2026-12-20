import HomeTypeWriter from './HomeTypeWriter'
import ResumeBtn from '@/versions/v4/components/button/ResumeBtn'
import SocialLInk from '@/versions/v4/components/section/home/SocialLInk'
import { socialLinks } from '@/versions/v4/constants'

const resumeBtnCss = 'flex items-center justify-center whitespace-nowrap py-2 text-lg font-bold uppercase tracking-widest text-void'

const HomeDetails = () => {
  return (
    <div className="order-2 z-20 lg:order-1">
      <div className="flex w-full flex-col items-start justify-center gap-y-8 px-4 lg:pl-[2rem] xl:pl-[4rem]">
        <div className="w-full space-y-3 text-center lg:text-left">
          <p className="font-mono text-sm uppercase tracking-[0.25em] text-cyan md:text-base">{"> hello, world. i am"}</p>
          <h1
            className="glitch font-display text-5xl font-bold uppercase leading-[0.95] text-lightWhite [text-shadow:3px_0_0_rgba(255,43,214,.55),-3px_0_0_rgba(0,240,255,.55)] sm:text-6xl xl:text-7xl"
            data-text="EZ Michael Yucor">
            EZ Michael <span className="text-sun">Yucor</span>
          </h1>
          <h4 className="whitespace-nowrap font-mono text-xl font-medium text-lightWhite/90 sm:text-2xl"> <HomeTypeWriter /> </h4>
        </div>

        <div className="flex w-full items-center justify-center gap-4 lg:justify-start">
          {socialLinks.map((data, index) => (
            <SocialLInk key={index} title={data.title} path={data.path} icon={data.icon} />
          ))}
        </div>

        <div className="flex w-full items-center justify-center lg:justify-start">
          <div className="w-fit cursor-pointer bg-sun px-8 font-display font-bold text-void transition-colors [clip-path:polygon(0_14px,14px_0,100%_0,100%_calc(100%_-_14px),calc(100%_-_14px)_100%,0_100%)] hover:bg-cyan">
            <ResumeBtn classnames={resumeBtnCss} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomeDetails
