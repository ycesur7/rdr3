import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Kan Sıçraması
export function BloodSplatter({ position, onComplete }) {
  const particles = useRef([])
  const [life, setLife] = useState(1)
  
  useEffect(() => {
    // 10-20 kan damlası oluştur
    const count = 10 + Math.floor(Math.random() * 10)
    particles.current = Array.from({ length: count }, () => ({
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 5,
        Math.random() * 3 + 2,
        (Math.random() - 0.5) * 5
      ),
      position: new THREE.Vector3(...position),
      size: Math.random() * 0.1 + 0.05
    }))
  }, [])
  
  useFrame((state, delta) => {
    setLife(prev => {
      const newLife = prev - delta * 2
      if (newLife <= 0 && onComplete) {
        onComplete()
      }
      return newLife
    })
    
    particles.current.forEach(p => {
      p.velocity.y -= 9.8 * delta
      p.position.add(p.velocity.clone().multiplyScalar(delta))
    })
  })
  
  if (life <= 0) return null
  
  return (
    <group>
      {particles.current.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[p.size, 6, 6]} />
          <meshBasicMaterial color="#8b0000" transparent opacity={life * 0.8} />
        </mesh>
      ))}
    </group>
  )
}

// Duman Efekti
export function SmokeEffect({ position, onComplete }) {
  const ref = useRef()
  const [life, setLife] = useState(1)
  const [scale, setScale] = useState(0.5)
  
  useFrame((state, delta) => {
    setLife(prev => {
      const newLife = prev - delta * 0.5
      if (newLife <= 0 && onComplete) {
        onComplete()
      }
      return newLife
    })
    
    setScale(prev => prev + delta * 2)
    
    if (ref.current) {
      ref.current.position.y += delta * 2
    }
  })
  
  if (life <= 0) return null
  
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[scale, 8, 8]} />
      <meshBasicMaterial 
        color="#666666" 
        transparent 
        opacity={life * 0.3}
        depthWrite={false}
      />
    </mesh>
  )
}

// Ateş Efekti
export function FireEffect({ position }) {
  const ref = useRef()
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 10) * 0.3
      ref.current.scale.x = 1 + Math.cos(state.clock.elapsedTime * 8) * 0.2
      ref.current.scale.z = 1 + Math.sin(state.clock.elapsedTime * 12) * 0.2
    }
  })
  
  return (
    <group position={position}>
      <mesh ref={ref}>
        <coneGeometry args={[0.5, 1.5, 8]} />
        <meshBasicMaterial 
          color="#ff4400" 
          transparent 
          opacity={0.8}
        />
      </mesh>
      <pointLight color="#ff6600" intensity={5} distance={10} />
      
      {/* Duman */}
      <mesh position={[0, 2, 0]}>
        <sphereGeometry args={[0.8, 8, 8]} />
        <meshBasicMaterial 
          color="#333333" 
          transparent 
          opacity={0.3}
        />
      </mesh>
    </group>
  )
}

// Altın Parıltı (görev hedefi için)
export function GoldGlint({ position }) {
  const ref = useRef()
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 2
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.3
    }
  })
  
  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[0.5, 0.1, 8, 16]} />
      <meshBasicMaterial 
        color="#ffd700" 
        emissive="#ffd700"
        emissiveIntensity={0.8}
      />
    </mesh>
  )
}
