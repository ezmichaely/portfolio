"use client"

import { useState, useEffect } from 'react';
import ResumeBtn from "@/versions/v3/components/button/ResumeBtn";
import { Link } from 'react-scroll';
import { useMediaQuery } from "@/versions/v3/hooks/useMediaQuery";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/versions/v3/components/ui/sheet"
import Menu from '@/versions/v3/assets/svg/shape/Menu';
import { colors } from '@/versions/v3/constants/colors';
import { cn } from '@/versions/v3/lib/twMerge';
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

const navItems = [
  { to: 'home', label: 'HOME', offset: -76 },
  { to: 'about', label: 'ABOUT', offset: 0 },
  { to: 'projects', label: 'PROJECTS', offset: 0 },
  { to: 'contact', label: 'CONTACT', offset: 0 },
];

const navLink = "relative flex cursor-pointer items-center justify-center py-2 text-base font-semibold uppercase tracking-[0.2em] text-lightWhite/80 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-cyan after:duration-300 after:content-[''] hover:text-cyan hover:after:scale-x-100 [&.active]:text-cyan [&.active]:after:scale-x-100";
const navLinkMobile = "w-full cursor-pointer border border-cyan/30 py-3 text-center font-display text-xl font-bold text-lightWhite hover:border-cyan hover:text-cyan [&.active]:border-cyan [&.active]:text-cyan";
const resumeDownload = "relative flex items-center justify-center whitespace-nowrap py-2 text-base font-bold uppercase tracking-widest text-void";

const Header = () => {

  const mediaQuery = useMediaQuery(1024);
  const [headerChange, setHeaderChange] = useState('shadow-none');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 60) { setHeaderChange('shadow-lg'); }
      else { setHeaderChange('shadow-none'); }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    gsap.to(window, { duration: 0.5, scrollTo: (0) });
  }

  return (
    <header className={cn(
      headerChange,
      'fixed left-0 top-0 z-40 flex w-screen select-none justify-between border-b border-cyan/20 bg-void/70 py-3 font-display backdrop-blur-md'
    )}>
      <div className="container flex max-w-screen-2xl items-center justify-between gap-8">

        <button type="button" onClick={handleScrollToTop}
          className="whitespace-nowrap font-mono text-xl font-bold tracking-wider text-sun md:text-2xl"
          aria-label="Scroll to top">
          {`<ezmichaely />`}
        </button>

        <div className="hidden w-fit items-center justify-start gap-6 lg:flex">
          <nav className="flex h-fit w-fit flex-row items-center justify-end gap-8 px-2">
            {navItems.map(({ to, label, offset }) => (
              <Link key={to} to={to} activeClass="active"
                spy={true} smooth={true} offset={offset}
                duration={500} className={navLink}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="cursor-pointer bg-sun px-6 text-void transition-colors [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_12px),calc(100%_-_12px)_100%,0_100%,0_12px)] hover:bg-cyan">
            <ResumeBtn classnames={resumeDownload} />
          </div>
        </div>

        {!mediaQuery &&
          <Sheet>
            <SheetTrigger asChild>
              <button type="button" className='lg:hidden border border-transparent hover:border-cyan p-1' aria-label="Open menu">
                <Menu color={colors.sun} size={24} />
              </button>
            </SheetTrigger>

            <SheetContent side="right" className='flex h-full items-start justify-center'>
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <div className='flex flex-col pt-8'>
                <nav className='flex flex-col items-center justify-center gap-4' aria-label="Mobile">
                  {navItems.map(({ to, label, offset }) => (
                    <SheetClose key={to} asChild>
                      <Link to={to} activeClass="active"
                        spy={true} smooth={true} offset={offset}
                        duration={500} className={navLinkMobile}>
                        {label}
                      </Link>
                    </SheetClose>
                  ))}

                  <div className="cursor-pointer bg-sun px-8 font-display text-void hover:bg-cyan">
                    <ResumeBtn classnames={resumeDownload} />
                  </div>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        }
      </div>
    </header>
  )
}

export default Header
