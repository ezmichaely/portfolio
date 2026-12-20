"use client"

import dynamic from 'next/dynamic'
import { useCallback, useState } from 'react'
import Image from 'next/image'
import { useCanvasReady } from './useCanvasReady'

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false })

/** Static poster always renders (SSR, no-WebGL, reduced motion); the 3D scene layers over it. */
const HeroStage = () => {
  const ready = useCanvasReady()
  const [drawn, setDrawn] = useState(false)
  const onReady = useCallback(() => setDrawn(true), [])
  return (
    <div className="hero-stage">
      <div aria-hidden="true" className="hero-glow" />
      <Image src="/img/hero-cyber.jpg" alt="EZ Michael Yucor, illustrated in a neon city at night"
        width={1000} height={1333} priority sizes="(min-width: 1024px) 520px, 80vw"
        className="hero-poster" style={{ opacity: drawn ? 0 : 1 }} />
      {ready && (
        <div className="hero-canvas"><HeroScene onReady={onReady} /></div>
      )}
      <span className="hero-tag hero-tag-a">ID // EZ-0X7</span>
      <span className="hero-tag hero-tag-b">NODE: PH-UTC+8</span>
    </div>
  )
}

export default HeroStage
