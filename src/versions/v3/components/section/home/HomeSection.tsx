import HomeDetails from '@/versions/v3/components/section/home/HomeDetails'
import HeroVisual from '@/versions/v3/components/section/home/HeroVisual'

const HomeSection = () => {
  return (
    <section id='home' className="flex min-h-screen items-center overflow-hidden pb-16 pt-28">
      <div className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-8">
        <HomeDetails />
        <div className="order-1 px-4 lg:order-2">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}

export default HomeSection
