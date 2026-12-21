import Image from "next/image";
import Link from "next/link";
import { socials } from "@/versions/v1/constants";
import { heroImage } from "@/versions/v1/assets/images";
import { Button } from "@/versions/v1/components/ui/button";
import { Section } from "@/versions/v1/components/ui/section";

export default function Main() {
  return (
    <Section id="main" className="bg-[#F4F6FB] lg:min-h-0" contentClassName="gap-y-6 px-0 lg:gap-y-0 lg:px-14">
      <div className="relative flex w-full flex-col-reverse items-center justify-between lg:flex-row lg:items-end">
        <div className="flex w-full flex-col items-center justify-center gap-8 bg-white px-6 pb-12 pt-10 lg:w-auto lg:items-start lg:self-center lg:bg-transparent lg:px-0 lg:pb-0 lg:pt-0">
          <div className="flex flex-col justify-center gap-3 text-center font-markpro font-bold lg:justify-start lg:text-left">
            <h1 className="whitespace-normal">
              <span className="block text-3xl text-blues-dark sm:text-4xl">
                Hi, I&rsquo;m
              </span>
              <span className="mt-1 block text-4xl leading-[1.05] text-blues-light sm:text-5xl lg:whitespace-nowrap lg:text-5xl 2xl:text-6xl">
                EZ Michael Yucor
              </span>
            </h1>
            <p className="font-markpro text-xl text-mirage-dark sm:text-2xl">
              Front-end Developer
            </p>
          </div>

          <div className="flex flex-row items-center justify-center gap-6 lg:justify-start">
            {socials.map((data) => (
              <Link
                key={data.title}
                href={data.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${data.title} profile`}
                className="rounded-lg transition duration-200 hover:-translate-y-0.5 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blues-light focus-visible:ring-offset-2"
              >
                <Image src={data.icon} alt="" height={40} className="h-9 w-auto sm:h-10" />
              </Link>
            ))}
          </div>

          <div className="flex w-full items-center justify-center lg:w-auto lg:justify-start">
            <Button
              variant="resume"
              href="/v1/EZ_MICHAEL_YUCOR-RESUME.pdf"
              target="_blank"
              aria-label="Open my resume in a new tab"
            >
              Resume / CV
            </Button>
          </div>
        </div>

        <div className="relative flex w-full justify-center lg:-ml-8 lg:w-auto lg:justify-start xl:-mr-14">
          <Image
            src={heroImage}
            alt="Portrait of EZ Michael Yucor over diagonal blue stripes"
            priority
            className="h-auto w-full max-w-[420px] sm:max-w-[520px] lg:h-[400px] lg:w-auto lg:max-w-none xl:h-[620px] 2xl:h-[680px]"
          />
        </div>
      </div>
    </Section>
  );
}
