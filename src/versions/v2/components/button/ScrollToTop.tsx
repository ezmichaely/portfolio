"use client"

import { useState, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { ArrowUp } from "lucide-react"
import { colors } from "@/versions/v2/constants/colors"
import { cn } from "@/versions/v2/lib/utils"

gsap.registerPlugin(ScrollToPlugin)

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 80)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    gsap.to(window, { duration: 0.5, scrollTo: 0 })
  }

  return (
    <div
      className={cn(
        "fixed bottom-5 right-5 z-50 transition-all duration-300",
        isVisible ? "visible opacity-100" : "invisible translate-y-2 opacity-0"
      )}
    >
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="rounded-lg border-2 border-lightWhite bg-moon p-2 transition-colors hover:border-sun focus-visible:border-sun focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <ArrowUp color={colors.sun} aria-hidden="true" />
      </button>
    </div>
  )
}

export default ScrollToTop
