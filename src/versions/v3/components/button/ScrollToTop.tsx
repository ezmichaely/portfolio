"use client"

import { useState, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { ArrowUp } from "lucide-react"
import { colors } from "@/versions/v3/constants/colors"
import { cn } from "@/versions/v3/lib/utils"

gsap.registerPlugin(ScrollToPlugin)

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 80)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    gsap.to(window, { duration: 0.5, scrollTo: 0 })
  }

  return (
    <div
      className={cn(
        "fixed bottom-5 right-5 z-[50] opacity-0 transition-opacity duration-300",
        isVisible && "opacity-100"
      )}
    >
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="rounded-lg border-2 border-lightWhite bg-moon p-2 outline-none hover:border-sun"
      >
        <ArrowUp color={colors.sun} />
      </button>
    </div>
  )
}

export default ScrollToTop
