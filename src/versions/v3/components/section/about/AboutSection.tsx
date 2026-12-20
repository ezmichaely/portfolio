import { aboutParagraph } from '@/versions/v3/constants'
import { ProfileImage, Skills } from '@/versions/v3/components'

const AboutSection = () => {
  return (
    <section id='about' className='w-full'>
      <div className='z-30 -mt-[70px] h-[78px] w-full bg-topEdge bg-auto bg-left-bottom bg-no-repeat lg:bg-repeat' />

      <div className='w-full bg-lightBlue py-8'>
        <div className='mx-auto w-full max-w-screen-2xl px-4 text-lightWhite lg:px-8'>
          <h3 className='text-center font-poppins text-5xl font-bold tracking-wide text-sun'>ABOUT ME</h3>

          <div className='my-8 grid grid-cols-2 gap-8'>
            <div className='col-span-2 flex h-full w-full items-start justify-center lg:col-span-1'>
              <ProfileImage />
            </div>

            <div className='col-span-2 space-y-6 text-xl font-light text-white lg:col-span-1 lg:text-justify lg:[&_p]:indent-5 [&_p_span]:text-sun'>
              {aboutParagraph.map((data, index) => (
                <p key={index} dangerouslySetInnerHTML={{ __html: data }} />
              ))}
            </div>
          </div>
        </div>

        <div className='w-screen bg-lightBlue py-8'>
          <Skills />
        </div>
      </div>

      <div className='h-[78px] w-full bg-botEdge bg-auto bg-left-bottom bg-no-repeat drop-shadow-lg lg:bg-repeat' />
    </section>
  )
}

export default AboutSection
