"use client"

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT = 700

const Field = () => {
  const pts = useRef<THREE.Points>(null)
  const grid = useRef<THREE.GridHelper>(null)

  const positions = useMemo(() => {
    // seeded so the field is identical every render (pure)
    let seed = 1337
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
    const a = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      a[i * 3] = (rnd() - 0.5) * 40
      a[i * 3 + 1] = rnd() * 18 - 2
      a[i * 3 + 2] = (rnd() - 0.5) * 40
    }
    return a
  }, [])

  useFrame((state, dt) => {
    const y = typeof window === 'undefined' ? 0 : window.scrollY
    const max = Math.max(1, document.body.scrollHeight - window.innerHeight)
    const t = y / max
    // scroll flies the camera forward along the grid and sweeps its heading
    const cam = state.camera
    cam.position.z += ((6 - t * 22) - cam.position.z) * 0.06
    cam.position.x += ((state.pointer.x * 0.8) - cam.position.x) * 0.04
    cam.position.y += ((1.6 + state.pointer.y * 0.3) - cam.position.y) * 0.04
    cam.lookAt(0, 1.2, cam.position.z - 10)
    if (pts.current) pts.current.rotation.y += dt * 0.01
    if (grid.current) grid.current.position.z = Math.round(cam.position.z / 2) * 2
  })

  return (
    <>
      {/* fog starts farther out so the near grid stays bright */}
      <fog attach="fog" args={['#090b14', 12, 46]} />
      <gridHelper ref={grid} args={[120, 60, '#22F5FF', '#2a3f7a']} position={[0, 0, 0]} />
      <points ref={pts}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.06} color="#FCEE0A" transparent opacity={0.9} sizeAttenuation />
      </points>
    </>
  )
}

const BackdropScene = () => (
  <Canvas camera={{ position: [0, 1.6, 6], fov: 60, near: 0.1, far: 60 }}
    dpr={[1, 1.5]}
    gl={{
      antialias: false, powerPreference: 'low-power',
      toneMapping: THREE.LinearToneMapping, toneMappingExposure: 1.15,
    }}>
    <color attach="background" args={['#090b14']} />
    <Field />
  </Canvas>
)

export default BackdropScene
