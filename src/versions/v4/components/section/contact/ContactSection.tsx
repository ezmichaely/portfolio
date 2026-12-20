import { contactEmail, socialLinks } from '@/versions/v4/constants'
import SocialLInk from '@/versions/v4/components/section/home/SocialLInk'
import CopyEmail from './CopyEmail'
import styles from './contact.module.css'

const hud = [
  { label: 'Location', value: 'Philippines' },
  { label: 'Timezone', value: 'UTC+8' },
  { label: 'Focus', value: 'Frontend · UI/UX' },
]

const ContactSection = () => {
  return (
    <section id='contact' className={styles.section}>
      <div className={styles.content}>
        <div className={`${styles.panel} clip-corner`}>
          <div className={styles.stripes} aria-hidden="true">
            <span className={styles.stripeLight} />
            <span className={styles.stripeBlue} />
            <span className={styles.stripeDark} />
            <span className={styles.stripeSun} />
          </div>

          <div className={styles.body}>
            <h2 className={styles.title}>
              Let&apos;s build something <span>remarkable.</span>
            </h2>
            <p className={styles.lead}>
              Have a project, a role, or an idea that needs a sharp, careful frontend?
              My inbox is open.
            </p>

            <CopyEmail email={contactEmail} />

            <div className={styles.socials}>
              {socialLinks.map((data) => (
                <SocialLInk key={data.title} title={data.title} path={data.path} icon={data.icon} />
              ))}
            </div>
          </div>

          <dl className={`${styles.hud} clip-corner-sm`}>
            {hud.map((item) => (
              <div key={item.label} className={styles.hudRow}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
