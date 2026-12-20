import { ContactForm } from "@/versions/v1/components/shared";

export default function Contact() {
  return (
    <section id="contact" className="w-screen bg-mirage-dark pt-16 lg:min-h-[calc(100vh_-_96px)]">
      <div className="mx-auto flex w-full max-w-screen-2xl flex-col items-center justify-start gap-y-6 px-6 duration-200 ease-linear lg:gap-y-16 lg:px-14">
        <div className="flex flex-col justify-center text-center font-markpro text-5xl font-bold lg:text-6xl">
          <h1 className="uppercase text-accent">Contact me</h1>
        </div>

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
      </div>
    </section>
  );
}
