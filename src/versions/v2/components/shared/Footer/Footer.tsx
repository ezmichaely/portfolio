"use client";

import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { logo_ezyDark, logo_face } from "@/versions/v2/assets/images";
import { footerDetails, copyRights, socials } from "@/versions/v2/constants";

gsap.registerPlugin(ScrollToPlugin);

export default function Footer() {
  const handleLogo = () => {
    gsap.to(window, { duration: 1, scrollTo: 0 });
  };

  return (
    <footer className="flex min-h-fit w-screen items-center border-t-4 border-blues-light bg-[#E8EAEE] py-6">
      <div className="mx-auto flex w-screen max-w-screen-2xl flex-col items-center justify-between gap-6 px-6 duration-200 md:flex-row md:gap-10 lg:px-14">
        <div className="flex flex-col items-center justify-center gap-3 duration-200 md:flex-row md:justify-start">
          <div
            onClick={handleLogo}
            className="flex max-w-fit cursor-pointer flex-row items-end justify-center gap-x-4 gap-y-3 duration-200 md:flex-col md:items-center"
          >
            <Image src={logo_face} alt="logo_face" priority height={80} />
            <Image src={logo_ezyDark} alt="logo_ezyDark" priority className="duration-200" />
          </div>

          <div className="w-full whitespace-nowrap text-xl text-mirage-dark duration-300 md:ml-4 md:text-lg lg:ml-16 lg:text-xl">
            {footerDetails.map((data) => (
              <p key={data.title}>
                <span className="font-inter font-medium">{data.title}: </span>
                <span className="ml-3 font-inter font-extrabold tracking-widest">
                  {data.content}
                </span>
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3">
          <div className="flex select-none flex-row items-center justify-center gap-8">
            {socials.map((data) => (
              <Link key={data.title} href={data.url} target="_blank">
                <Image src={data.icon} alt={data.title} height={40} priority />
              </Link>
            ))}
          </div>
          <div className="text-center font-markpro font-semibold tracking-wide text-mirage-dark">
            {copyRights}
          </div>
        </div>
      </div>
    </footer>
  );
}
