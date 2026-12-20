import { HomeDetails, HomeImage } from '@/versions/v2/components'

const HomeSection = () => {
  return (
    <section id='home' className='min-h-fit overflow-hidden bg-moon'>
      <div className='relative h-full w-full'>
        <div className='mx-auto grid w-full max-w-screen-2xl grid-cols-2 gap-x-8'>
          <HomeDetails />
          <HomeImage />
        </div>
        <div className='absolute bottom-0 left-0 z-30 h-full w-full bg-bottom lg:bg-hero' />
      </div>
    </section>
  )
}

export default HomeSection
