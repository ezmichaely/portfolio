import Image from "next/image";
import { aboutImage } from "@/versions/v2/assets/images";
import { about, techStacks } from "@/versions/v2/constants";
import { Section, SectionTitle } from "@/versions/v2/components/ui/section";

export default function About() {
  return (
    <Section
      id="about"
      className="bg-mirage-dark py-16"
      contentClassName="mb-12 lg:mb-0"
    >
      <SectionTitle className="uppercase tracking-widest text-accent">About me</SectionTitle>

      <div className="relative flex w-full flex-col items-center justify-between gap-y-12 lg:flex-row lg:justify-between lg:gap-x-36">
        <Image
          src={aboutImage}
          alt="hex shape"
          priority
          className="h-[250px] object-contain lg:h-[300px]"
        />

        <div className="flex flex-col gap-y-10">
          {about.map((data) => (
            <p key={data.title} className="text-left text-2xl">
              {data.content}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-12 w-full">
        <h1 className="mb-2 font-inter text-2xl font-semibold text-accent">Tech Stack: </h1>
        <div className="flex w-full flex-row flex-wrap items-center justify-start gap-4 overflow-x-hidden">
          {techStacks.map((data) => (
            <div
              key={data.key}
              className="flex flex-col items-center justify-center gap-4 rounded border border-blues-light px-3 py-2"
            >
              <Image
                src={data.icon}
                alt={data.key}
                className="h-[50px] min-h-[50px] w-fit bg-mirage-dark object-contain shadow-lg"
              />
              <p className="font-inter text-sm font-medium uppercase tracking-wide">{data.name}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
