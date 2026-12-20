"use client"

import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { ResumeBtn } from "@/versions/v2/components"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/versions/v2/components/ui/sheet"
import Menu from '@/versions/v2/assets/svg/shape/Menu'
import { colors } from '@/versions/v2/constants/colors'
import { cn } from '@/versions/v2/lib/utils'

gsap.registerPlugin(ScrollToPlugin)

const navItems = [
  { to: 'home', label: 'HOME', offset: -76 },
  { to: 'about', label: 'ABOUT', offset: 0 },
  { to: 'projects', label: 'PROJECTS', offset: 0 },
  { to: 'contact', label: 'CONTACT', offset: 0 },
]

const navLink =
  "relative flex cursor-pointer items-center justify-center py-2 text-lg font-semibold uppercase tracking-widest text-white transition-colors hover:text-sun focus-visible:text-sun focus-visible:outline-none md:w-fit md:px-0 md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-[2px] md:after:w-full md:after:origin-right md:after:scale-x-0 md:after:bg-sun md:after:duration-300 md:after:content-[''] md:hover:bg-transparent"
const navLinkActive = "!text-sun md:after:scale-x-100"
const navLinkMobile =
  "flex w-full cursor-pointer items-center justify-center bg-darkBlue px-4 py-3 text-center font-robotoSlab text-lg font-bold uppercase tracking-widest text-white transition-colors hover:bg-lightBlue focus-visible:bg-lightBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun"
const navLinkMobileActive = "!bg-lightBlue"
const resumeLink =
  "relative flex items-center justify-center whitespace-nowrap py-2 text-lg font-bold uppercase tracking-widest text-moon focus-visible:outline-none"

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [headerHidden, setHeaderHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    let lastY = window.scrollY

    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y >= 60)

      if (y <= 160) {
        setHeaderHidden(false)
      } else if (Math.abs(y - lastY) > 8) {
        // Hide while scrolling down, bring it back on the way up.
        setHeaderHidden(y > lastY)
      }

      lastY = y
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleScrollToTop = () => {
    gsap.to(window, { duration: reduceMotion ? 0 : 0.5, scrollTo: 0 })
  }

  return (
    <motion.header
      initial={false}
      animate={{ y: headerHidden && !reduceMotion ? '-110%' : 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      onFocusCapture={() => setHeaderHidden(false)}
      className={cn(
        'fixed left-0 top-0 z-40 flex w-full select-none justify-between py-4 font-robotoSlab backdrop-blur-lg transition-[background-color,box-shadow] duration-300 ease-linear',
        scrolled ? 'bg-moon/85 shadow-lg' : 'bg-moon/50 shadow-none'
      )}
    >
      <div className="container flex max-w-screen-2xl items-center justify-between gap-8">
        <motion.button
          onClick={handleScrollToTop}
          whileHover={reduceMotion ? undefined : { scale: 1.04 }}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          className="whitespace-nowrap rounded-sm text-2xl font-semibold tracking-wider text-sun drop-shadow-xl transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-moon"
        >
          {`<ezmichaely />`}
        </motion.button>

        <div className="hidden w-fit items-center justify-start overflow-hidden lg:flex">
          <nav
            aria-label="Primary"
            className="flex h-fit w-fit flex-row items-center justify-end gap-8 bg-primary px-8 duration-200 [clip-path:polygon(16px_0,100%_0,100%_50px,calc(100%-20px)_48px,calc(100%-20px)_2000%,0_2000%,0_16px)]"
          >
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} activeClass={navLinkActive}
                spy smooth offset={item.offset} duration={500} className={navLink}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="cursor-pointer bg-sun px-8 text-moon transition-colors [clip-path:polygon(0_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%,0_16px)] hover:bg-sun/90 focus-within:bg-sun/90 focus-within:ring-2 focus-within:ring-sun focus-within:ring-inset">
            <ResumeBtn classnames={resumeLink} />
          </div>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <motion.button
              aria-label="Open navigation menu"
              whileTap={reduceMotion ? undefined : { scale: 0.9 }}
              className='rounded-sm border border-transparent p-1.5 transition-colors hover:border-sun focus-visible:border-sun focus-visible:outline-none lg:hidden'
            >
              <Menu color={colors.sun} size={24} />
            </motion.button>
          </SheetTrigger>

          <SheetContent
            side="right"
            aria-describedby={undefined}
            className='flex w-full max-w-[300px] flex-col gap-0 border-l-0 bg-moon px-0 pb-8 pt-16'
          >
            <SheetTitle className='px-6 pb-4 text-left font-robotoSlab text-xs font-semibold uppercase tracking-[0.3em] text-sun'>
              Menu
            </SheetTitle>

            <nav aria-label="Mobile" className='flex w-full flex-col gap-2 px-4'>
              {navItems.map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setOpen(false)}
                  spy smooth offset={item.offset} duration={500}
                  activeClass={navLinkMobileActive} className={navLinkMobile}>
                  {item.label}
                </Link>
              ))}

              <div
                onClick={() => setOpen(false)}
                className="mt-4 w-full cursor-pointer bg-sun font-robotoSlab text-moon transition-colors hover:bg-sun/90 focus-within:ring-2 focus-within:ring-moon"
              >
                <ResumeBtn classnames={resumeLink} />
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  )
}

export default Header
