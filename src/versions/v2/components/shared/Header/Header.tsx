"use client";

import Image from "next/image";
import { Link } from "react-scroll";
import { TbCode, TbPhone, TbSmartHome, TbUserHeart } from "react-icons/tb";
import type { IconType } from "react-icons";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { logo_ezy, logo_face } from "@/versions/v2/assets/images";

gsap.registerPlugin(ScrollToPlugin);

const navLinks: { to: string; title: string; Icon: IconType }[] = [
  { to: "main", title: "HOME", Icon: TbSmartHome },
  { to: "about", title: "ABOUT", Icon: TbUserHeart },
  { to: "projects", title: "PROJECTS", Icon: TbCode },
  { to: "contact", title: "CONTACT", Icon: TbPhone },
];

const navLink =
  "relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-3xl font-semibold uppercase tracking-widest hover:bg-white hover:text-blues-light hover:duration-300 md:w-fit md:px-0 md:py-2 md:text-lg md:before:absolute md:before:left-0 md:before:top-0 md:before:h-1 md:before:w-full md:before:origin-left md:before:scale-x-0 md:before:bg-blues-light md:before:duration-300 md:before:content-[''] md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-1 md:after:w-full md:after:origin-right md:after:scale-x-0 md:after:bg-blues-light md:after:duration-300 md:after:content-[''] md:hover:bg-transparent md:hover:text-white md:hover:after:scale-x-100";

const navLinkActive =
  "bg-white text-blues-light md:bg-transparent md:text-white md:after:scale-x-100";

export default function Header() {
  const handleLogo = () => {
    gsap.to(window, { duration: 1, scrollTo: 0 });
  };

  return (
    <header className="fixed left-0 top-0 z-40 flex h-24 max-h-24 w-screen select-none items-center bg-blues-dark shadow-xl">
      <div className="mx-auto flex w-screen max-w-screen-2xl flex-row items-center justify-between px-6 lg:px-14">
        <div onClick={handleLogo} className="flex w-fit cursor-pointer flex-row items-end">
          <Image
            src={logo_face}
            alt="logo_face"
            height={70}
            priority
            className="hidden sm:flex sm:duration-200 sm:ease-linear"
          />
          <Image
            src={logo_ezy}
            alt="logo_ezy"
            height={60}
            priority
            className="-mb-4 flex sm:-mb-1 sm:ml-4 sm:duration-200 sm:ease-linear"
          />
        </div>

        <nav className="flex flex-row items-center justify-end gap-6 duration-200 lg:gap-8">
          {navLinks.map(({ to, title, Icon }) => (
            <Link
              key={to}
              to={to}
              activeClass={navLinkActive}
              spy={true}
              smooth={true}
              offset={-96}
              duration={500}
              className={navLink}
            >
              <Icon className="drop-shadow-md duration-300 md:hidden" />
              <span className="hidden font-markpro duration-300 md:flex">{title}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
