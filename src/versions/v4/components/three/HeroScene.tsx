"use client"

/* R3F animates by mutating three.js objects inside useFrame; that is the intended pattern. */
/* eslint-disable react-hooks/immutability */

import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'

const vert = /* glsl */`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

// Photo plane: scanlines, RGB split that follows the pointer, rare glitch slice.
const frag = /* glsl */`
  uniform sampler2D uMap;
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;
  float hash(float n) { return fract(sin(n) * 43758.5453); }
  void main() {
    vec2 uv = vUv;
    float slice = step(0.985, hash(floor(uTime * 3.0))) * step(abs(uv.y - hash(floor(uTime * 3.0) + 1.0)), 0.03);
    uv.x += slice * 0.025;
    float split = 0.0016 + length(uPointer) * 0.004;
    float r = texture2D(uMap, uv + vec2(split, 0.0)).r;
    float g = texture2D(uMap, uv).g;
    float b = texture2D(uMap, uv - vec2(split, 0.0)).b;
    vec3 col = vec3(r, g, b);
    float scan = 0.94 + 0.06 * sin(uv.y * 900.0 + uTime * 2.0);
    col *= scan;
    // fade to transparent at the bottom so the figure sits in the page
    float fade = smoothstep(0.0, 0.22, uv.y);
    gl_FragColor = vec4(col, fade);
  }
`

const Portrait = ({ onReady }: { onReady: () => void }) => {
  useEffect(() => { onReady() }, [onReady])
  const group = useRef<THREE.Group>(null)
  const map = useLoader(THREE.TextureLoader, '/img/hero-cyber.jpg')
  map.colorSpace = THREE.SRGBColorSpace
  const uniforms = useMemo(() => ({
    uMap: { value: map },
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2() },
  }), [map])
  const rings = useRef<THREE.Group>(null)

  useFrame((state, dt) => {
    const { pointer } = state
    uniforms.uTime.value += dt
    uniforms.uPointer.value.lerp(pointer, 0.08)
    if (group.current) {
      group.current.rotation.y += (pointer.x * 0.35 - group.current.rotation.y) * 0.06
      group.current.rotation.x += (-pointer.y * 0.18 - group.current.rotation.x) * 0.06
    }
    if (rings.current) {
      rings.current.rotation.z += dt * 0.15
      rings.current.rotation.y += dt * 0.1
    }
  })

  return (
    <group ref={group}>
      {/* back frame, pushed behind to read as depth */}
      <mesh position={[0.18, -0.12, -0.9]}>
        <planeGeometry args={[3.0, 4.0]} />
        <meshBasicMaterial color="#00F0FF" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh position={[-0.2, 0.1, -0.5]}>
        <planeGeometry args={[3.0, 4.0]} />
        <meshBasicMaterial color="#FF2BD6" transparent opacity={0.1} />
      </mesh>

      <mesh>
        <planeGeometry args={[3.0, 4.0]} />
        <shaderMaterial vertexShader={vert} fragmentShader={frag}
          uniforms={uniforms} transparent />
      </mesh>

      <group ref={rings} position={[1.5, 1.3, 0.7]}>
        <mesh><octahedronGeometry args={[0.26, 0]} />
          <meshBasicMaterial color="#FCEE0A" wireframe /></mesh>
        <mesh><torusGeometry args={[0.46, 0.008, 8, 64]} />
          <meshBasicMaterial color="#00F0FF" /></mesh>
      </group>
      <mesh position={[-1.55, -1.1, 0.6]} rotation={[0.6, 0.4, 0]}>
        <icosahedronGeometry args={[0.2, 0]} />
        <meshBasicMaterial color="#FF2BD6" wireframe />
      </mesh>
    </group>
  )
}

const HeroScene = ({ onReady }: { onReady: () => void }) => (
  <Canvas camera={{ position: [0, 0, 6.8], fov: 40 }} dpr={[1, 1.75]}
    gl={{ alpha: true, antialias: true }} style={{ background: 'transparent' }}>
    <Portrait onReady={onReady} />
  </Canvas>
)

export default HeroScene
