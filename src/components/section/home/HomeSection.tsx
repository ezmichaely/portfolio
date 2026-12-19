import styles from './home.module.css'
import HomeDetails from '@/components/section/home/HomeDetails'
import HeroStage from '@/components/three/HeroStage'

const HomeSection = () => {
  return (
    <section id='home' className={styles.homeSection}>
      <div className={styles.homeContent}>
        <HomeDetails />
        <div className={styles.stage}>
          <HeroStage />
        </div>
      </div>
    </section>
  )
}

export default HomeSection
