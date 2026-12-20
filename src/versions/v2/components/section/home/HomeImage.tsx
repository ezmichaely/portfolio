import Image from 'next/image'
import { heroImage } from '@/versions/v2/assets/image'
import Reveal from '@/versions/v2/components/common/motion/Reveal'

const parallelogram =
  '-mt-[500px] h-[700px] w-[130px] origin-bottom-left rotate-[20deg] lg:h-[calc(100vh_+_900px)] lg:min-h-[900px] lg:w-[300px]'

const HomeImage = () => {
  const alt = `EZ Michael Yucor posing in front of layered blue and white paper panels`
  return (
    <Reveal
      className='order-1 col-span-2 h-[500px] min-h-[500px] max-h-[500px] overflow-x-visible lg:order-2 lg:col-span-1 lg:h-full lg:min-h-[900px] lg:max-h-full'
      y={32}
      amount={0.05}
    >
      <div className='flex h-full w-full flex-row items-start justify-start overflow-x-visible xs:justify-center lg:items-end lg:justify-start'>
        <div className='-ml-[110px] flex h-[500px] w-fit flex-row items-end justify-center xs:-ml-[150px] lg:h-screen lg:justify-start'>
          <div className={`z-10 bg-lightWhite ${parallelogram}`} />
          <div className={`z-10 bg-lightBlue ${parallelogram}`} />

          <div className='relative z-20 duration-200 ease-linear'>
            <Image
              src={heroImage}
              alt={alt}
              priority
              sizes='(max-width: 1024px) 100vw, 50vw'
              className='-ml-[76px] mt-[100px] h-[400px] w-auto min-w-fit duration-200 ease-linear lg:-ml-[292px] lg:mb-0 lg:h-fit'
            />
          </div>

          <div className={`z-30 -ml-[170px] bg-darkBlue ${parallelogram}`} />
        </div>
      </div>
    </Reveal>
  )
}

export default HomeImage
