import Image from "next/image";
import Link from "next/link";
import { socials } from "@/versions/v1/constants";
import { heroImage } from "@/versions/v1/assets/images";
import { Button } from "@/versions/v1/components/ui/button";

export default function Main() {
  return (
    <section id="main" className="w-screen bg-[#DDDDDD] lg:min-h-[calc(100vh_-_96px)]">
      <div className="mx-auto flex w-full max-w-screen-2xl flex-col items-center justify-start gap-y-6 px-0 duration-200 ease-linear lg:gap-y-16 lg:px-14">
        <div className="relative flex w-full flex-col-reverse items-center justify-between lg:flex-row">
          <div className="flex w-full flex-col items-center justify-center gap-6 bg-white pb-12 lg:w-auto lg:bg-transparent lg:pb-0">
            <div className="mt-10 flex flex-col justify-center gap-2 text-center font-markpro font-bold lg:mt-0 lg:justify-start lg:text-left">
              <h1 className="whitespace-normal text-5xl text-blues-dark lg:text-6xl">
                <span className="whitespace-nowrap">Hi there 👋,</span>
                <span className="whitespace-nowrap">&nbsp; I am</span>
              </h1>
              <h1 className="text-5xl tracking-normal text-blues-light lg:text-7xl">
                EZ Michael Yucor
              </h1>
              <h4 className="text-2xl text-mirage-dark">
                <span> Front-end Developer / </span>
                <span className="whitespace-nowrap"> UX Designer </span>
              </h4>
            </div>

            <div className="flex w-full flex-row items-center justify-center gap-8 lg:justify-start">
              {socials.map((data) => (
                <Link key={data.title} href={data.url} target="_blank">
                  <Image src={data.icon} alt={data.title} height={40} priority />
                </Link>
              ))}
            </div>

            <div className="flex w-full items-center justify-center lg:justify-start">
              <Button variant="resume" href="/v1/EZ_MICHAEL_YUCOR-RESUME.pdf" target="_blank">
                Resume / CV
              </Button>
            </div>
          </div>

          <div className="relative flex justify-start duration-200 ease-linear lg:-ml-24 xl:-mr-60">
            <Image
              src={heroImage}
              alt="hero"
              priority
              className="h-[400px] w-auto min-w-fit duration-200 ease-linear lg:h-auto lg:min-h-[calc(100vh_-_96px)] xl:h-[740px] xl:w-fit xl:min-w-fit"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
