"use client";

import Image from "next/image";
import { Link } from "react-scroll";
import { TbCode, TbPhone, TbSmartHome, TbUserHeart } from "react-icons/tb";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { logo_ezy, logo_face } from "@/versions/v1/assets/images";

gsap.registerPlugin(ScrollToPlugin);

const navLinkClass =
  "relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-2xl font-semibold uppercase tracking-widest transition-colors duration-300 hover:bg-white hover:text-blues-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blues-dark md:w-fit md:px-1 md:text-lg md:before:absolute md:before:left-0 md:before:top-0 md:before:h-1 md:before:w-full md:before:origin-left md:before:scale-x-0 md:before:bg-blues-light md:before:transition-transform md:before:duration-300 md:before:content-[''] md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-1 md:after:w-full md:after:origin-right md:after:scale-x-0 md:after:bg-blues-light md:after:transition-transform md:after:duration-300 md:after:content-[''] md:hover:bg-transparent md:hover:text-white md:hover:after:scale-x-100";

const navLinkActiveClass = "bg-white text-blues-light md:bg-transparent md:text-white md:after:scale-x-100";

const links = [
  { to: "main", label: "HOME", Icon: TbSmartHome },
  { to: "about", label: "ABOUT", Icon: TbUserHeart },
  { to: "projects", label: "PROJECTS", Icon: TbCode },
  { to: "contact", label: "CONTACT", Icon: TbPhone },
];

export default function Header() {
  const handleLogo = () => {
    gsap.to(window, { duration: 1, scrollTo: 0 });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-24 select-none items-center border-b border-white/10 bg-blues-dark shadow-xl">
      <div className="mx-auto flex w-full max-w-screen-2xl flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-14">
        <button
          type="button"
          onClick={handleLogo}
          aria-label="EZ Michael Yucor - scroll to top"
          className="flex w-fit shrink-0 cursor-pointer flex-row items-end rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blues-dark"
        >
          <Image
            src={logo_face}
            alt=""
            height={70}
            priority
            className="hidden h-[70px] w-auto sm:block"
          />
          <Image
            src={logo_ezy}
            alt=""
            height={60}
            priority
            className="h-10 w-auto sm:ml-2 sm:h-[60px] md:ml-4"
          />
        </button>

        <nav aria-label="Primary" className="flex flex-row items-center justify-end gap-1 sm:gap-2 md:gap-6 lg:gap-8">
          {links.map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              activeClass={navLinkActiveClass}
              spy
              smooth
              offset={-96}
              duration={500}
              aria-label={label}
              className={navLinkClass}
            >
              <Icon aria-hidden="true" className="drop-shadow-md md:hidden" />
              <span className="hidden font-markpro md:flex">{label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
