import Image from 'next/image'
import { heroImage } from '@/versions/v2/assets/image'

const parallelogram =
  '-mt-[500px] h-[700px] w-[130px] origin-bottom-left rotate-[20deg] lg:h-[calc(100vh_+_900px)] lg:min-h-[900px] lg:w-[300px]'

const HomeImage = () => {
  const alt = `EZ Michael Yucor posing in front of layered blue and white paper panels`
  return (
    <div
      className='order-1 col-span-2 h-[500px] min-h-[500px] max-h-[500px] overflow-x-visible lg:order-2 lg:col-span-1 lg:h-full lg:min-h-[900px] lg:max-h-full'
    >
      <div className='flex h-full w-full flex-row items-start justify-start overflow-x-visible xs:justify-center lg:items-end lg:justify-start'>
        <div className='-ml-[110px] flex h-[500px] w-fit flex-row items-end justify-center xs:-ml-[150px] lg:h-screen lg:justify-start'>
          <div className={`hero-slide z-10 bg-lightWhite ${parallelogram}`} />
          <div className={`hero-slide z-10 bg-lightBlue [animation-delay:120ms] ${parallelogram}`} />

          {/* Fixed width keeps the last stripe flush with the others, whatever size the photo renders at. */}
          <div className='hero-slide relative z-20 w-[169px] shrink-0 [animation-delay:240ms]'>
            <Image
              src={heroImage}
              alt={alt}
              priority
              sizes='600px'
              className='-ml-[76px] mt-[100px] h-[400px] w-auto min-w-fit duration-200 ease-linear lg:-ml-[292px] lg:mb-0 lg:h-[min(85vh,774px)]'
            />
          </div>

          <div className={`hero-slide z-30 -ml-[170px] bg-darkBlue [animation-delay:360ms] ${parallelogram}`} />
        </div>
      </div>
    </div>
  )
}

export default HomeImage
