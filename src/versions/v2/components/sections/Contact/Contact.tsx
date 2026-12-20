import ContactForm from "@/versions/v2/components/shared/ContactForm/ContactForm";
import { Section, SectionTitle } from "@/versions/v2/components/ui/section";

export default function Contact() {
  return (
    <Section id="contact" className="bg-mirage-dark pt-16">
      <SectionTitle className="uppercase text-accent">Contact me</SectionTitle>

      <div className="relative flex w-full flex-col items-center justify-between gap-14 lg:flex-row lg:justify-between">
        <div className="flex w-full flex-col items-start justify-start gap-y-10 lg:w-1/2">
          <div className="font-inter text-3xl font-bold leading-tight lg:text-[40px]">
            <h3>
              Let’s connect. <br />
              Tell me about your <br />
              project needs.
            </h3>
          </div>

          <p className="font-markpro text-lg font-bold tracking-widest text-[#FEBE67] lg:text-2xl">
            I will make things possible.
          </p>
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
