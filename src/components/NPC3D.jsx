import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useCylinder } from '@react-three/cannon'
import { Text } from '@react-three/drei'

export default function NPC3D({ type, position, name, health: initialHealth = 100, onKilled, isBoss = false }) {
  const groupRef = useRef()
  const [ref] = useCylinder(() => ({
    mass: 70,
    position: position,
    args: [0.4, 0.4, 1.8, 8],
    type: type === 'civilian' ? 'Static' : 'Kinematic',
    material: { friction: 0.9 }
  }))

  const [health, setHealth] = useState(initialHealth)
  const [npcState, setNpcState] = useState('idle')
  const [isDead, setIsDead] = useState(false)

  const colors = {
    lawman: { body: '#1e3a8a', pants: '#1e293b', vest: '#92400e', hat: '#1c1917' },
    outlaw: { body: '#7f1d1d', pants: '#3f1d1d', vest: '#1c1917', hat: '#3a1810' },
    civilian: { body: '#78716c', pants: '#57534e', vest: '#a8a29e', hat: '#654321' }
  }

  const outfit = colors[type] || colors.civilian

  useEffect(() => {
    const handleDamage = (event) => {
      if (event.detail.targetId === name && !isDead) {
        const newHealth = health - event.detail.damage
        setHealth(newHealth)
        
        if (newHealth <= 0) {
          setIsDead(true)
          setNpcState('dead')
          if (onKilled) {
            setTimeout(() => onKilled(), 100)
          }
        } else {
          setNpcState('hurt')
          setTimeout(() => setNpcState('idle'), 500)
        }
      }
    }
    
    const handleInteract = (event) => {
      if (event.detail.npcName === name && type !== 'outlaw') {
        window.dispatchEvent(new CustomEvent('showNPCDialogue', {
          detail: { npcName: name }
        }))
      }
    }
    
    window.addEventListener('npcDamage', handleDamage)
    window.addEventListener('npcInteract', handleInteract)
    return () => {
      window.removeEventListener('npcDamage', handleDamage)
      window.removeEventListener('npcInteract', handleInteract)
    }
  }, [health, isDead, name, onKilled, type])

  useFrame((state) => {
    if (groupRef.current && npcState === 'idle' && !isDead) {
      groupRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02
    }
    
    if (isDead && groupRef.current) {
      groupRef.current.rotation.x = Math.min(groupRef.current.rotation.x + 0.05, Math.PI / 2)
    }
  })

  if (isDead && health <= -50) {
    return null
  }

  return (
    <group ref={groupRef} position={position}>
      <mesh ref={ref} userData={{ npcName: name, npcType: type }} castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.4, 1.8, 8]} />
        <meshStandardMaterial color={outfit.body} roughness={0.7} />
      </mesh>
      
      <mesh position={[-0.15, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.15, 0.9, 12]} />
        <meshStandardMaterial color={outfit.pants} roughness={0.8} />
      </mesh>
      <mesh position={[0.15, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.15, 0.9, 12]} />
        <meshStandardMaterial color={outfit.pants} roughness={0.8} />
      </mesh>
      
      <mesh position={[-0.15, 0.05, 0.05]} castShadow>
        <boxGeometry args={[0.2, 0.15, 0.3]} />
        <meshStandardMaterial color="#3a1810" roughness={0.6} />
      </mesh>
      <mesh position={[0.15, 0.05, 0.05]} castShadow>
        <boxGeometry args={[0.2, 0.15, 0.3]} />
        <meshStandardMaterial color="#3a1810" roughness={0.6} />
      </mesh>
      
      <mesh position={[0, 1.65, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.15, 12]} />
        <meshStandardMaterial color="#d4a574" roughness={0.5} />
      </mesh>
      
      <mesh position={[0, 1.85, 0]} castShadow>
        <sphereGeometry args={[0.25, 20, 20]} />
        <meshStandardMaterial color="#d4a574" roughness={0.4} />
      </mesh>
      
      <mesh position={[0, 2.05, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.3, 0.25, 20]} />
        <meshStandardMaterial color={outfit.hat} roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.2, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.45, 0.08, 20]} />
        <meshStandardMaterial color={outfit.hat} roughness={0.8} />
      </mesh>
      
      {(type === 'lawman' || type === 'outlaw') && (
        <mesh position={[0.45, 0.8, 0]} castShadow rotation={[0, 0, -0.3]}>
          <cylinderGeometry args={[0.08, 0.08, 0.4, 12]} />
          <meshStandardMaterial color="#654321" roughness={0.7} />
        </mesh>
      )}
      
      {type === 'lawman' && (
        <mesh position={[0, 1.4, 0.37]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.02, 5]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.1} />
        </mesh>
      )}
      
      {isBoss && (
        <mesh position={[0, 2.5, 0]} castShadow>
          <torusGeometry args={[0.3, 0.05, 8, 16]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
        </mesh>
      )}
      
      <Text
        position={[0, 2.7, 0]}
        fontSize={isBoss ? 0.25 : 0.18}
        color={isBoss ? '#ff0000' : 'white'}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.03}
        outlineColor="black"
      >
        {name}
      </Text>
      
      {health < initialHealth && health > 0 && (
        <group position={[0, 2.5, 0]}>
          <mesh>
            <planeGeometry args={[1, 0.1]} />
            <meshBasicMaterial color="#333333" />
          </mesh>
          <mesh position={[-(1 - health / initialHealth) / 2, 0, 0.01]}>
            <planeGeometry args={[health / initialHealth, 0.08]} />
            <meshBasicMaterial color={health > 50 ? '#00ff00' : health > 25 ? '#ffff00' : '#ff0000'} />
          </mesh>
        </group>
      )}
      
      {isDead && (
        <Text
          position={[0, 3, 0]}
          fontSize={0.4}
          color="#ff0000"
          anchorX="center"
          anchorY="middle"
        >
          ☠️
        </Text>
      )}
    </group>
  )
}
