import { Mail, Phone } from "lucide-react"
import { contactEmail, contactPhone, contactPhoneHref } from "@/versions/v2/constants/contact"
import { socialLinks } from "@/versions/v2/constants"
import SocialLInk from "@/versions/v2/components/section/home/SocialLInk"

const linkCls =
  "group flex items-center gap-4 border border-lightWhite/10 bg-darkBlue/60 p-4 transition-colors hover:border-sun/70 hover:bg-darkBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-moon"

const iconCls =
  "flex h-12 w-12 shrink-0 items-center justify-center bg-sun text-moon transition-colors group-hover:bg-lightBlue group-hover:text-sun [clip-path:polygon(0_10px,10px_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%)]"

const ContactInfo = () => {
  return (
    <div className="flex h-full flex-col justify-center gap-8">
      <div className="space-y-4">
        <p className="font-robotoSlab text-sm font-semibold uppercase tracking-[0.3em] text-sun">
          Reach me directly
        </p>

        <ul className="space-y-3">
          <li>
            <a href={`mailto:${contactEmail}`} className={linkCls}>
              <span aria-hidden="true" className={iconCls}>
                <Mail size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-lightWhite/80">
                  Email
                </span>
                <span className="block break-all font-medium text-lightWhite transition-colors group-hover:text-sun">
                  {contactEmail}
                </span>
              </span>
            </a>
          </li>

          <li>
            <a href={contactPhoneHref} className={linkCls}>
              <span aria-hidden="true" className={iconCls}>
                <Phone size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-lightWhite/80">
                  Phone
                </span>
                <span className="block font-medium text-lightWhite transition-colors group-hover:text-sun">
                  {contactPhone}
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>

      <div className="space-y-3">
        <p className="font-robotoSlab text-sm font-semibold uppercase tracking-[0.3em] text-sun">
          Find me online
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {socialLinks.map((data) => (
            <SocialLInk key={data.title} title={data.title} path={data.path} icon={data.icon} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ContactInfo
