import ContactForm from "@/versions/v2/components/section/contact/ContactForm"
import ContactInfo from "@/versions/v2/components/section/contact/ContactInfo"
import Reveal from "@/versions/v2/components/common/motion/Reveal"
import { Stagger, StaggerItem } from "@/versions/v2/components/common/motion/Stagger"

const ContactSection = () => {
  return (
    <section id="contact" className="w-full bg-moon py-16 sm:py-20">
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-center font-poppins text-4xl font-bold tracking-wide text-sun sm:text-5xl">
            CONTACT ME
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base font-light leading-relaxed text-lightWhite sm:text-lg">
            Got a project, a role, or just a wild idea? Send it over &mdash; my inbox is
            always open.
          </p>
        </Reveal>

        <Stagger
          className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-5 lg:gap-10"
          stagger={0.12}
        >
          <StaggerItem className="lg:col-span-2">
            <ContactInfo />
          </StaggerItem>
          <StaggerItem className="lg:col-span-3">
            <ContactForm />
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}

export default ContactSection
