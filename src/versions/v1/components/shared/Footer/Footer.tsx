"use client";

import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { logo_ezyDark, logo_face } from "@/versions/v1/assets/images";
import { footerDetails, copyRights, socials } from "@/versions/v1/constants";

gsap.registerPlugin(ScrollToPlugin);

export default function Footer() {
  const handleLogo = () => {
    gsap.to(window, { duration: 1, scrollTo: 0 });
  };

  return (
    <footer className="flex w-full items-center border-t-4 border-blues-light bg-[#E8EAEE] py-8">
      <div className="mx-auto flex w-full max-w-screen-2xl flex-col items-center justify-between gap-8 px-6 md:flex-row lg:px-14">
        <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:justify-start md:gap-6">
          <button
            type="button"
            onClick={handleLogo}
            aria-label="EZ Michael Yucor - scroll to top"
            className="flex w-fit cursor-pointer flex-row items-end justify-center gap-x-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blues-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#E8EAEE] md:flex-col md:items-center md:gap-y-3"
          >
            <Image src={logo_face} alt="" height={64} className="h-16 w-auto" />
            <Image src={logo_ezyDark} alt="" height={60} className="h-10 w-auto md:h-auto" />
          </button>

          <div className="flex flex-col gap-1 text-center text-base text-mirage-dark md:ml-2 md:text-left md:text-sm lg:ml-10 lg:text-base">
            {footerDetails.map((data) => (
              <p key={data.title}>
                <span className="font-inter font-medium">{data.title}: </span>
                {data.href ? (
                  <a
                    href={data.href}
                    className="break-words font-inter font-bold tracking-wide underline-offset-2 transition-colors hover:text-blues-light hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blues-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#E8EAEE]"
                  >
                    {data.content}
                  </a>
                ) : (
                  <span className="font-inter font-bold tracking-wide">{data.content}</span>
                )}
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3">
          <div className="flex select-none flex-row items-center justify-center gap-4 sm:gap-6">
            {socials.map((data) => (
              <Link
                key={data.title}
                href={data.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${data.title} profile`}
                className="rounded-lg transition duration-200 hover:-translate-y-0.5 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blues-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#E8EAEE]"
              >
                <Image src={data.icon} alt="" height={36} className="h-9 w-auto" />
              </Link>
            ))}
          </div>
          <p className="text-center font-markpro text-xs font-semibold tracking-wide text-mirage-dark/80">
            {copyRights}
          </p>
          <Link
            href="/versions"
            className="rounded font-markpro text-xs font-bold tracking-wide text-mirage-dark underline underline-offset-4 hover:text-blues-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blues-light"
          >
            All versions
          </Link>
        </div>
      </div>
    </footer>
  );
}
