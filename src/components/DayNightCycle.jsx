import { useEffect, useState, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sky } from '@react-three/drei'
import * as THREE from 'three'

export default function DayNightCycle({ onTimeChange }) {
  const [timeOfDay, setTimeOfDay] = useState(12) // 0-24 saat
  const [sunPosition, setSunPosition] = useState([100, 20, 100])
  
  useFrame((state, delta) => {
    // Zaman ilerlemesi (1 saniye = 1 dakika)
    setTimeOfDay(prev => {
      const newTime = (prev + delta / 60) % 24
      if (onTimeChange) onTimeChange(newTime)
      return newTime
    })
  })
  
  useEffect(() => {
    // Güneş pozisyonu hesapla
    const angle = (timeOfDay / 24) * Math.PI * 2 - Math.PI / 2
    const x = Math.cos(angle) * 100
    const y = Math.sin(angle) * 100
    setSunPosition([x, Math.max(y, -20), 100])
  }, [timeOfDay])
  
  // Gece/Gündüz renkleri
  const isNight = timeOfDay < 6 || timeOfDay > 20
  const isDawn = timeOfDay >= 6 && timeOfDay < 8
  const isDusk = timeOfDay >= 18 && timeOfDay < 20
  
  let skyColor = '#87CEEB' // Gündüz
  let ambientIntensity = 0.6
  let sunIntensity = 1.8
  
  if (isNight) {
    skyColor = '#0a0a2e'
    ambientIntensity = 0.2
    sunIntensity = 0.3
  } else if (isDawn || isDusk) {
    skyColor = '#ff6b35'
    ambientIntensity = 0.4
    sunIntensity = 1.2
  }
  
  return (
    <>
      <color attach="background" args={[skyColor]} />
      
      <Sky
        distance={450000}
        sunPosition={sunPosition}
        inclination={0.6}
        azimuth={0.25}
      />
      
      <ambientLight intensity={ambientIntensity} />
      
      <directionalLight
        position={sunPosition}
        intensity={sunIntensity}
        castShadow
        shadow-mapSize={[4096, 4096]}
        shadow-camera-left={-150}
        shadow-camera-right={150}
        shadow-camera-top={150}
        shadow-camera-bottom={-150}
        shadow-bias={-0.0001}
      />
      
      <hemisphereLight
        skyColor={skyColor}
        groundColor="#c2b280"
        intensity={0.5}
      />
      
      {/* Ay (gece) */}
      {isNight && (
        <mesh position={[-sunPosition[0], Math.abs(sunPosition[1]), sunPosition[2]]}>
          <sphereGeometry args={[5, 32, 32]} />
          <meshBasicMaterial color="#ffffee" />
        </mesh>
      )}
      
      {/* Yıldızlar (gece) */}
      {isNight && (
        <Stars />
      )}
      
      {/* Saat göstergesi */}
      <group position={[0, 50, 0]}>
        <mesh>
          <planeGeometry args={[10, 2]} />
          <meshBasicMaterial 
            color="#000000" 
            transparent 
            opacity={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </>
  )
}

function Stars() {
  const count = 1000
  const positions = new Float32Array(count * 3)
  
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 400
    positions[i * 3 + 1] = Math.random() * 100 + 50
    positions[i * 3 + 2] = (Math.random() - 0.5) * 400
  }
  
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.5} color="#ffffff" />
    </points>
  )
}
