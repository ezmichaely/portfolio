"use client"

import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { ResumeBtn } from "@/versions/v3/components"
import { useMediaQuery } from "@/versions/v3/hooks/useMediaQuery"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/versions/v3/components/ui/sheet"
import Menu from '@/versions/v3/assets/svg/shape/Menu'
import { colors } from '@/versions/v3/constants/colors'
import { cn } from '@/versions/v3/lib/utils'

gsap.registerPlugin(ScrollToPlugin)

const navItems = [
  { to: 'home', label: 'HOME', offset: -76 },
  { to: 'about', label: 'ABOUT', offset: 0 },
  { to: 'projects', label: 'PROJECTS', offset: 0 },
  { to: 'contact', label: 'CONTACT', offset: 0 },
]

const navLink =
  "relative flex cursor-pointer items-center justify-center py-2 text-lg font-semibold uppercase tracking-widest text-white md:w-fit md:px-0 md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-[2px] md:after:w-full md:after:origin-right md:after:scale-x-0 md:after:bg-sun md:after:duration-300 md:after:content-[''] md:hover:bg-transparent md:hover:after:scale-x-100"
const navLinkActive = "text-white md:bg-transparent md:after:scale-x-100"
const navLinkMobile =
  "w-full cursor-pointer bg-darkBlue py-2 text-center font-robotoSlab text-xl font-bold text-white hover:bg-lightBlue"
const resumeLink =
  "relative flex items-center justify-center whitespace-nowrap py-2 text-lg font-bold uppercase tracking-widest text-moon"

const Header = () => {
  const isDesktop = useMediaQuery(1024)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY >= 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleScrollToTop = () => {
    gsap.to(window, { duration: 0.5, scrollTo: 0 })
  }

  return (
    <header
      className={cn(
        'fixed left-0 top-0 z-40 flex w-screen select-none justify-between bg-moon/50 py-4 font-robotoSlab backdrop-blur-lg duration-300 ease-linear',
        scrolled ? 'shadow-lg' : 'shadow-none'
      )}
    >
      <div className="container flex max-w-screen-2xl items-center justify-between gap-8">
        <button onClick={handleScrollToTop}
          className="whitespace-nowrap text-2xl font-semibold tracking-wider text-sun drop-shadow-xl">
          {`<ezmichaely />`}
        </button>

        <div className="hidden w-fit items-center justify-start overflow-hidden lg:flex">
          <nav className="flex h-fit w-fit flex-row items-center justify-end gap-8 bg-primary px-8 duration-200 [clip-path:polygon(16px_0,100%_0,100%_50px,calc(100%-20px)_48px,calc(100%-20px)_2000%,0_2000%,0_16px)]">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} activeClass={navLinkActive}
                spy smooth offset={item.offset} duration={500} className={navLink}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="cursor-pointer bg-sun px-8 text-moon [clip-path:polygon(0_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%,0_16px)] hover:bg-sun/90">
            <ResumeBtn classnames={resumeLink} />
          </div>
        </div>

        {!isDesktop &&
          <Sheet>
            <SheetTrigger asChild>
              <button aria-label="Open menu" className='border border-transparent p-1 hover:border-sun lg:hidden'>
                <Menu color={colors.sun} size={24} />
              </button>
            </SheetTrigger>

            <SheetContent side="right" className='flex h-full items-start justify-center'>
              <div className='flex flex-col pt-8'>
                <nav className='flex flex-col items-center justify-center gap-4'>
                  {navItems.map((item) => (
                    <SheetClose asChild key={item.to}>
                      <Link to={item.to}
                        spy smooth offset={item.offset} duration={500} className={navLinkMobile}>
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}

                  <div className="cursor-pointer bg-sun px-8 font-robotoSlab text-moon hover:bg-sun/90">
                    <ResumeBtn classnames={resumeLink} />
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
