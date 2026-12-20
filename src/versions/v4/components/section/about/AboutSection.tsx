import { aboutParagraph } from '@/versions/v4/constants'
import ProfileImage from '@/versions/v4/components/section/about/ProfileImage'
import Skills from '@/versions/v4/components/section/about/Skills'

const AboutSection = () => {
  return (
    <section id='about' className="relative z-30 w-full">
      <div className="w-full py-20">
        <div className="mx-auto w-full max-w-screen-2xl px-4 text-lightWhite lg:px-8">
          <h3 className="text-center font-display text-4xl font-bold uppercase tracking-[0.12em] text-sun md:text-5xl">ABOUT ME</h3>

          <div className="my-12 grid grid-cols-2 items-center gap-8 lg:gap-14">
            <div className="col-span-2 flex h-full w-full items-start justify-center lg:col-span-1">
              <ProfileImage />
            </div>

            <div className="col-span-2 max-w-[68ch] space-y-6 border border-cyan/30 bg-moon/70 p-6 text-lg font-light text-lightWhite/90 backdrop-blur-sm [clip-path:polygon(0_18px,18px_0,100%_0,100%_calc(100%_-_18px),calc(100%_-_18px)_100%,0_100%)] lg:col-span-1 lg:p-8 lg:text-xl [&_span]:font-medium [&_span]:text-sun">
              {aboutParagraph.map((data, index) => (
                <p key={index} dangerouslySetInnerHTML={{__html: data}} />
              ))}
            </div>
          </div>
        </div>

        <div className="w-full py-8">
          <Skills />
        </div>
      </div>
    </section>
  )
}

export default AboutSection
