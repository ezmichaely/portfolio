"use client"

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'

const TICKS = Array.from({ length: 12 }, (_, i) => i)

/** CSS/SVG/framer-motion cyberpunk hero: animated grid, glow, scanlines and a framed portrait. */
const HeroVisual = () => {
  const reduce = useReducedMotion()

  return (
    <div className="hero-stage">
      <div className="hero-grid-floor" aria-hidden="true" />
      <div className="hero-aura" aria-hidden="true" />

      <motion.svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="hero-reticle origin-center"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 48, ease: 'linear', repeat: Infinity }}
      >
        <rect x="8" y="8" width="384" height="384" fill="none" stroke="rgba(0,240,255,.14)" />
        <circle cx="200" cy="200" r="190" fill="none" stroke="rgba(0,240,255,.35)" strokeDasharray="2 10" />
        <circle cx="200" cy="200" r="176" fill="none" stroke="rgba(255,43,214,.32)" strokeDasharray="36 220" />
        {TICKS.map((tick) => (
          <line
            key={tick}
            x1="200"
            y1="6"
            x2="200"
            y2={tick % 3 === 0 ? 18 : 12}
            stroke="rgba(0,240,255,.5)"
            strokeWidth="1.5"
            transform={`rotate(${tick * 30} 200 200)`}
          />
        ))}
      </motion.svg>

      <motion.div
        className="hero-frame clip-corner"
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}
      >
        <Image
          src="/img/hero-cyber.jpg"
          alt="EZ Michael Yucor illustrated in a neon cyberpunk city"
          fill
          preload
          sizes="(min-width: 1024px) 420px, 70vw"
          className="hero-portrait"
        />
        <div className="hero-rgb" aria-hidden="true" />
        <div className="hero-scanlines" aria-hidden="true" />
        {!reduce && (
          <motion.div
            className="hero-sweep"
            aria-hidden="true"
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 4.5, ease: 'linear', repeat: Infinity, repeatDelay: 1.5 }}
          />
        )}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M4 16 V4 H16" fill="none" stroke="#00F0FF" strokeWidth="1.4" />
          <path d="M84 4 H96 V16" fill="none" stroke="#00F0FF" strokeWidth="1.4" />
          <path d="M96 84 V96 H84" fill="none" stroke="#FF2BD6" strokeWidth="1.4" />
          <path d="M16 96 H4 V84" fill="none" stroke="#FF2BD6" strokeWidth="1.4" />
        </svg>
      </motion.div>

      <span className="hero-tag hero-tag-a">ID // EZ-0X7</span>
      <span className="hero-tag hero-tag-b">NODE: PH-UTC+8</span>

      <motion.span
        className="hero-status"
        animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.4, ease: 'easeInOut', repeat: Infinity }}
      >
        <span className="hero-status-dot animate-blink" aria-hidden="true" />
        SYSTEM ONLINE
      </motion.span>
    </div>
  )
}

export default HeroVisual
