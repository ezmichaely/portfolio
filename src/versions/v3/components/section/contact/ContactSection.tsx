import { contactEmail, socialLinks } from '@/versions/v3/constants'
import SocialLInk from '@/versions/v3/components/section/home/SocialLInk'
import CopyEmail from './CopyEmail'

const hud = [
  { label: 'Location', value: 'Philippines' },
  { label: 'Timezone', value: 'UTC+8' },
  { label: 'Focus', value: 'Frontend · UI/UX' },
]

const ContactSection = () => {
  return (
    <section id='contact' className="relative z-20 py-24">
      <div className="mx-auto max-w-screen-2xl px-4 lg:px-8">
        <div className="clip-corner relative grid grid-cols-1 gap-10 overflow-hidden border border-cyan/30 bg-moon/70 px-6 py-12 backdrop-blur-sm sm:px-10 lg:grid-cols-12 lg:px-16 lg:py-20">
          <div className="absolute -right-16 inset-y-0 hidden flex-row gap-0 lg:flex" aria-hidden="true">
            <span className="block h-full w-[120px] -skew-x-[20deg] bg-cyan/10" />
            <span className="block h-full w-[120px] -skew-x-[20deg] bg-magenta/25" />
            <span className="block h-full w-[120px] -skew-x-[20deg] bg-cyan/20" />
            <span className="ml-6 block h-full w-[16px] -skew-x-[20deg] bg-sun" />
          </div>

          <div className="relative z-10 flex flex-col items-start lg:col-span-8">
            <h2 className="mt-3 font-poppins text-4xl font-bold leading-tight text-lightWhite sm:text-5xl xl:text-6xl">
              Let&apos;s build something <span className="text-sun">remarkable.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-lightWhite/80">
              Have a project, a role, or an idea that needs a sharp, careful frontend?
              My inbox is open.
            </p>

            <CopyEmail email={contactEmail} />

            <div className="mt-10 flex items-center gap-4">
              {socialLinks.map((data) => (
                <SocialLInk key={data.title} title={data.title} path={data.path} icon={data.icon} />
              ))}
            </div>
          </div>

          <dl className="clip-corner-sm relative z-10 divide-y divide-lightWhite/10 self-end border border-cyan/40 bg-void/80 font-display lg:col-span-4">
            {hud.map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-6 px-5 py-4">
                <dt className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">{item.label}</dt>
                <dd className="font-semibold text-lightWhite">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
