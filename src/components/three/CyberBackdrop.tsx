"use client"

import dynamic from 'next/dynamic'
import { useCanvasReady } from './useCanvasReady'

const BackdropScene = dynamic(() => import('./BackdropScene'), { ssr: false })

/** Fixed full-page WebGL grid + particles. Pure CSS fallback when WebGL/motion is off. */
const CyberBackdrop = () => {
  const ready = useCanvasReady()
  return (
    <div aria-hidden="true" className="cyber-backdrop">
      {ready && <BackdropScene />}
    </div>
  )
}

export default CyberBackdrop
