import { aboutParagraph } from '@/versions/v2/constants'
import { ProfileImage, Skills } from '@/versions/v2/components'
import Reveal from '@/versions/v2/components/common/motion/Reveal'
import { Stagger, StaggerItem } from '@/versions/v2/components/common/motion/Stagger'

const AboutSection = () => {
  return (
    <section id='about' className='w-full'>
      <div className='z-30 -mt-[70px] h-[78px] w-full bg-topEdge bg-auto bg-bottom bg-repeat-x lg:bg-repeat' />

      <div className='w-full bg-lightBlue py-8'>
        <div className='mx-auto w-full max-w-screen-2xl px-4 text-lightWhite sm:px-6 lg:px-8'>
          <Reveal>
            <h2 className='text-center font-poppins text-4xl font-bold tracking-wide text-sun sm:text-5xl'>
              ABOUT ME
            </h2>
          </Reveal>

          <Stagger className='my-8 grid grid-cols-1 gap-8 lg:grid-cols-2' stagger={0.12}>
            <StaggerItem className='flex h-full w-full items-start justify-center'>
              <ProfileImage />
            </StaggerItem>

            <StaggerItem className='space-y-6 text-lg font-light leading-relaxed text-white sm:text-xl lg:text-justify lg:[&_p]:indent-5 [&_p_span]:text-sun'>
              {aboutParagraph.map((data, index) => (
                <p key={index} dangerouslySetInnerHTML={{ __html: data }} />
              ))}
            </StaggerItem>
          </Stagger>
        </div>

        <div className='w-full bg-lightBlue py-4'>
          <Skills />
        </div>
      </div>

      <div className='h-[78px] w-full bg-botEdge bg-auto bg-bottom bg-repeat-x drop-shadow-lg lg:bg-repeat' />
    </section>
  )
}

export default AboutSection
