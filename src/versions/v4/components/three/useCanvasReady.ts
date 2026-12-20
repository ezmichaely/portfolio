"use client"

import { useSyncExternalStore } from 'react'

const noop = () => () => {}

const check = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}

/** True only when WebGL exists and the visitor has not asked for reduced motion. False on the server. */
export const useCanvasReady = () => useSyncExternalStore(noop, check, () => false)
