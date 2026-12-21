import Image from "next/image";
import { aboutImage } from "@/versions/v1/assets/images";
import { about, techStacks } from "@/versions/v1/constants";
import { Section, SectionTitle } from "@/versions/v1/components/ui/section";

export default function About() {
  return (
    <Section id="about" className="bg-mirage-dark py-16 lg:py-24" contentClassName="gap-y-12 lg:gap-y-20">
      <SectionTitle className="tracking-widest text-accent">About me</SectionTitle>

      <div className="flex w-full flex-col items-center justify-between gap-10 lg:flex-row lg:gap-20">
        <Image
          src={aboutImage}
          alt="Portrait of EZ Michael Yucor"
          className="h-[220px] w-auto object-contain sm:h-[250px] lg:h-[320px]"
        />

        <div className="flex max-w-prose flex-col gap-6">
          {about.map((data) => (
            <p
              key={data.title}
              className="text-left font-inter text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl"
            >
              {data.content}
            </p>
          ))}
        </div>
      </div>

      <div className="w-full">
        <h3 className="mb-4 font-inter text-xl font-semibold text-accent sm:text-2xl">Tech Stack</h3>
        <ul className="grid w-full grid-cols-4 gap-2 sm:grid-cols-5 sm:gap-3 lg:grid-cols-10">
          {techStacks.map((data) => (
            <li
              key={data.key}
              className="group flex flex-col items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-2 py-3 transition-colors duration-200 hover:border-blues-light hover:bg-white/10"
            >
              <Image
                src={data.icon}
                alt={`${data.name} logo`}
                className="h-9 w-auto object-contain drop-shadow"
              />
              <span className="text-center font-inter text-[11px] font-medium sm:text-xs uppercase tracking-wide text-white/80">
                {data.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
