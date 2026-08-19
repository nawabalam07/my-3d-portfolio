import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float } from '@react-three/drei'
import * as THREE from 'three'

function RotatingShape({ geometry, position, color, speed = 1, scale = 1 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003 * speed
      meshRef.current.rotation.y += 0.005 * speed
      meshRef.current.rotation.z += 0.002 * speed
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometry}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          wireframe
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  )
}

function GlowingSphere({ position, color, scale = 0.3 }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.material.emissiveIntensity =
        0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.3
    }
  })
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={0.7}
      />
    </mesh>
  )
}

export default function FloatingShapes() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ position: 'absolute', inset: 0 }}
      gl={{ antialias: true, alpha: true }}
    >
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#00f5ff" />
      <pointLight position={[-5, -5, -5]} intensity={1} color="#7c3aed" />

      {/* Starfield */}
      <Stars
        radius={80}
        depth={60}
        count={3000}
        factor={3}
        saturation={0}
        fade
        speed={0.5}
      />

      {/* Floating wireframe shapes */}
      <RotatingShape
        geometry={<icosahedronGeometry args={[1.2, 1]} />}
        position={[-3.5, 1.5, -1]}
        color="#00f5ff"
        speed={0.8}
        scale={1}
      />
      <RotatingShape
        geometry={<torusGeometry args={[0.8, 0.3, 12, 40]} />}
        position={[3.2, -1.2, -2]}
        color="#7c3aed"
        speed={1.2}
        scale={1}
      />
      <RotatingShape
        geometry={<octahedronGeometry args={[1, 0]} />}
        position={[2.5, 2, -1]}
        color="#00f5ff"
        speed={0.6}
        scale={0.8}
      />
      <RotatingShape
        geometry={<boxGeometry args={[1.2, 1.2, 1.2]} />}
        position={[-2.8, -1.8, -1.5]}
        color="#7c3aed"
        speed={1}
        scale={0.9}
      />
      <RotatingShape
        geometry={<tetrahedronGeometry args={[1, 0]} />}
        position={[0, 2.5, -3]}
        color="#00f5ff"
        speed={0.7}
        scale={0.7}
      />
      <RotatingShape
        geometry={<torusKnotGeometry args={[0.6, 0.2, 64, 8]} />}
        position={[-1, -2.8, -2]}
        color="#a855f7"
        speed={0.9}
        scale={0.8}
      />

      {/* Glowing spheres (accent particles) */}
      <GlowingSphere position={[1.5, 1.5, 1]} color="#00f5ff" scale={0.15} />
      <GlowingSphere position={[-2, 0.5, 0.5]} color="#7c3aed" scale={0.1} />
      <GlowingSphere position={[0.5, -1.5, 1]} color="#a855f7" scale={0.12} />
    </Canvas>
  )
}
