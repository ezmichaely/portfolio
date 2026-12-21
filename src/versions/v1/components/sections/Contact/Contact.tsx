import { ContactForm } from "@/versions/v1/components/shared";
import { Section, SectionTitle } from "@/versions/v1/components/ui/section";

export default function Contact() {
  return (
    <Section id="contact" className="bg-mirage-dark py-16 lg:py-24" contentClassName="gap-y-10 lg:gap-y-16">
      <SectionTitle className="text-accent">Contact me</SectionTitle>

      <div className="relative flex w-full flex-col items-center justify-between gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
        <div className="flex w-full flex-col items-start justify-start gap-8 lg:w-1/2">
          <div className="font-inter text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[40px]">
            <h3>
              Let&rsquo;s connect.
              <br className="hidden sm:block" /> Tell me about your project.
            </h3>
          </div>

          <p className="font-markpro text-lg font-bold tracking-widest text-[#FEBE67] lg:text-2xl">
            I build landing pages, dashboards and web apps.
          </p>
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
