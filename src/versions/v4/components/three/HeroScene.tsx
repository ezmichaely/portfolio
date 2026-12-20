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

// Soft additive halo sitting behind the portrait so the hero lifts off the dark page.
const glowFrag = /* glsl */`
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * vec2(1.0, 0.82);
    float a = pow(smoothstep(0.5, 0.0, length(p)), 2.0);
    vec3 col = mix(vec3(1.0, 0.17, 0.84), vec3(0.0, 0.94, 1.0), smoothstep(0.2, 0.85, vUv.y));
    gl_FragColor = vec4(col, a * 0.6);
  }
`

// Photo plane: scanlines, RGB split that follows the pointer, rare glitch slice, neon rim light.
const frag = /* glsl */`
  uniform sampler2D uMap;
  uniform float uTime;
  uniform float uBoost;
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
    // lift shadows/midtones, keep highlights from clipping
    col = pow(col, vec3(0.85)) * uBoost;
    float scan = 0.97 + 0.03 * sin(uv.y * 900.0 + uTime * 2.0);
    col *= scan;
    // rim light hugging the frame edge, cyan at the top fading to magenta at the bottom
    vec2 edgeDist = min(vUv, 1.0 - vUv);
    float edge = 1.0 - smoothstep(0.0, 0.045, min(edgeDist.x, edgeDist.y));
    vec3 rim = mix(vec3(0.0, 0.94, 1.0), vec3(1.0, 0.17, 0.84), vUv.y);
    col += rim * edge * 0.55;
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
    uBoost: { value: 1.18 },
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
      {/* additive halo behind everything */}
      <mesh position={[0, 0, -1.4]}>
        <planeGeometry args={[6.4, 7.4]} />
        <shaderMaterial vertexShader={vert} fragmentShader={glowFrag}
          transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* back frame, pushed behind to read as depth */}
      <mesh position={[0.18, -0.12, -0.9]}>
        <planeGeometry args={[3.0, 4.0]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.9}
          wireframe transparent opacity={0.5} />
      </mesh>
      <mesh position={[-0.2, 0.1, -0.5]}>
        <planeGeometry args={[3.0, 4.0]} />
        <meshStandardMaterial color="#FF2BD6" emissive="#FF2BD6" emissiveIntensity={0.6}
          transparent opacity={0.18} />
      </mesh>

      <mesh>
        <planeGeometry args={[3.0, 4.0]} />
        <shaderMaterial vertexShader={vert} fragmentShader={frag}
          uniforms={uniforms} transparent />
      </mesh>

      <group ref={rings} position={[1.5, 1.3, 0.7]}>
        <mesh><octahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial color="#FCEE0A" emissive="#FCEE0A" emissiveIntensity={1.2} wireframe /></mesh>
        <mesh><torusGeometry args={[0.46, 0.008, 8, 64]} />
          <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={1.6} /></mesh>
      </group>
      <mesh position={[-1.55, -1.1, 0.6]} rotation={[0.6, 0.4, 0]}>
        <icosahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#FF2BD6" emissive="#FF2BD6" emissiveIntensity={1.2} wireframe />
      </mesh>
    </group>
  )
}

const HeroScene = ({ onReady }: { onReady: () => void }) => (
  <Canvas camera={{ position: [0, 0, 6.8], fov: 40 }} dpr={[1, 1.75]}
    gl={{
      alpha: true, antialias: true,
      toneMapping: THREE.LinearToneMapping, toneMappingExposure: 1.2,
    }}
    style={{ background: 'transparent' }}>
    {/* fill so nothing reads as black */}
    <ambientLight intensity={1.2} />
    {/* key light, cool white from the front-right */}
    <directionalLight position={[2.5, 3, 4]} intensity={2.6} color="#E8FBFF" />
    {/* neon rim lights from behind the portrait */}
    <pointLight position={[-3, 1.5, -2]} intensity={26} color="#00F0FF" distance={14} />
    <pointLight position={[3, -1.5, -1.5]} intensity={22} color="#FF2BD6" distance={14} />
    {/* warm accent near the floating shapes */}
    <pointLight position={[1.5, 2, 2.5]} intensity={10} color="#FCEE0A" distance={10} />
    <Portrait onReady={onReady} />
  </Canvas>
)

export default HeroScene
