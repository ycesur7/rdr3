import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useCylinder } from '@react-three/cannon'
import { Text } from '@react-three/drei'

function Deer({ position, onKilled }) {
  const [ref, api] = useCylinder(() => ({
    mass: 80,
    position: position,
    args: [0.4, 0.4, 1.2, 8]
  }))
  
  const [health, setHealth] = useState(100)
  const [isDead, setIsDead] = useState(false)
  const moveTimer = useRef(0)
  
  useFrame((state, delta) => {
    if (isDead) return
    
    // Rastgele hareket
    moveTimer.current -= delta
    if (moveTimer.current <= 0) {
      const vx = (Math.random() - 0.5) * 5
      const vz = (Math.random() - 0.5) * 5
      api.velocity.set(vx, 0, vz)
      moveTimer.current = 2 + Math.random() * 3
    }
  })
  
  useEffect(() => {
    const handleDamage = (event) => {
      if (event.detail.targetId === `deer_${position.join('_')}`) {
        const newHealth = health - event.detail.damage
        setHealth(newHealth)
        
        if (newHealth <= 0) {
          setIsDead(true)
          if (onKilled) onKilled()
        }
      }
    }
    
    window.addEventListener('animalDamage', handleDamage)
    return () => window.removeEventListener('animalDamage', handleDamage)
  }, [health, position, onKilled])
  
  if (isDead) return null
  
  return (
    <group>
      <mesh ref={ref} castShadow userData={{ animalType: 'deer', animalId: `deer_${position.join('_')}` }}>
        <capsuleGeometry args={[0.4, 1.2, 8, 16]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>
      
      <Text position={[position[0], position[1] + 2, position[2]]} fontSize={0.2} color="#88ff88">
        🦌 Geyik
      </Text>
    </group>
  )
}

export default function WildlifeSystem({ playerPos }) {
  const animals = [
    { type: 'deer', position: [50, 0, 50] },
    { type: 'deer', position: [-60, 0, 40] },
    { type: 'deer', position: [40, 0, -60] },
    { type: 'deer', position: [-50, 0, -40] }
  ]
  
  return (
    <>
      {animals.map((animal, i) => (
        <Deer key={i} position={animal.position} />
      ))}
    </>
  )
}
