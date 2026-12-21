"use client"

import { useState, useEffect } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { ArrowUp } from "lucide-react"
import { colors } from "@/versions/v2/constants/colors"

gsap.registerPlugin(ScrollToPlugin)

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 80)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    gsap.to(window, { duration: reduceMotion ? 0 : 0.5, scrollTo: 0 })
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="scroll-to-top"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
          className="fixed bottom-5 right-5 z-50"
        >
          <motion.button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            whileHover={reduceMotion ? undefined : { y: -3 }}
            whileTap={reduceMotion ? undefined : { scale: 0.9 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="group rounded-lg border-2 border-lightWhite bg-moon p-2 transition-[border-color,box-shadow] hover:border-sun hover:shadow-[0_0_20px_-2px_rgba(252,238,10,0.5)] focus-visible:border-sun focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowUp
              color={colors.sun}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ScrollToTop
