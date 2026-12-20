import styles from './homeDetails.module.css'
import HomeTypeWriter from './HomeTypeWriter';
import ResumeBtn from '@/versions/v4/components/button/ResumeBtn'
import SocialLInk from '@/versions/v4/components/section/home/SocialLInk'
import { socialLinks } from '@/versions/v4/constants';


const HomeDetails = () => {

  const resumeBtnCss = `text-void text-lg whitespace-nowrap relative uppercase font-bold tracking-widest flex items-center justify-center py-2`;


  return (
    <div className={styles.homeDetailsContainer}>
      <div className={styles.homeDetailsContent}>
        <div className={styles.details}>
          <p className={styles.greet}>{"> hello, world. i am"}</p>
          <h1 className={`${styles.name} glitch`} data-text="EZ Michael Yucor">EZ Michael <span>Yucor</span></h1>
          <h4 className={styles.position}> <HomeTypeWriter /> </h4>
        </div>

        <div className={styles.socials}>
          {socialLinks.map((data, index) => (
            <SocialLInk key={index} title={data.title} path={data.path} icon={data.icon} />
          ))}
        </div>

        <div className={styles.btnDownloadContainer}>
          <div className={styles.btnDownload}>
            <ResumeBtn classnames={resumeBtnCss} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomeDetails