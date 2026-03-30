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

  // Hasar alma sistemi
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
    
    // Etkileşim sistemi
    const handleInteract = (event) => {
      if (event.detail.npcName === name && type !== 'outlaw') {
        const dialogues = {
          'Şerif Morgan': 'Kasabayı korumak için buradayım. Sen de yardım edersen memnun olurum.',
          'Yardımcı Davis': 'Haydutlar son zamanlarda çok aktif. Dikkatli ol.',
          'Barmen Joe': 'Bir viski ister misin? İlk içki benden.',
          'Mary Linton': 'Arthur, sen iyi bir adamsın. Bunu biliyorum.',
          'Banker Smith': 'Bankamı koruduğun için teşekkürler!',
          'John Marston': 'Çiftlikte çok iş var. Yardım edebilir misin?',
          'Abigail Roberts': 'John bazen çok inatçı olabiliyor.',
          'Sadie Adler': 'Haydutlardan nefret ediyorum. Hepsini temizlemeliyiz.',
          'Charles Smith': 'Doğa bize çok şey öğretir. Dinlemeyi bil.',
          'Hosea Matthews': 'Yaşlı bir adamın tavsiyesi: Geçmişi geride bırak.'
        }
        
        alert(dialogues[name] || 'Merhaba yabancı!')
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
      <group ref={ref} userData={{ npcName: name, npcType: type }}>
        <mesh visible={false}>
          <cylinderGeometry args={[0.4, 0.4, 1.8, 8]} />
        </mesh>
      </group>
      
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
      
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.4, 0.8, 16]} />
        <meshStandardMaterial color={outfit.body} roughness={0.7} />
      </mesh>
      
      <mesh position={[0, 1.2, 0.05]} castShadow>
        <cylinderGeometry args={[0.36, 0.41, 0.7, 16]} />
        <meshStandardMaterial color={outfit.vest} roughness={0.9} />
      </mesh>
      
      <mesh position={[-0.5, 1.2, 0]} castShadow rotation={[0, 0, 0.3]}>
        <cylinderGeometry args={[0.1, 0.12, 0.7, 12]} />
        <meshStandardMaterial color={outfit.body} roughness={0.7} />
      </mesh>
      <mesh position={[0.5, 1.2, 0]} castShadow rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.1, 0.12, 0.7, 12]} />
        <meshStandardMaterial color={outfit.body} roughness={0.7} />
      </mesh>
      
      <mesh position={[-0.6, 0.8, 0]} castShadow>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial color="#d4a574" roughness={0.6} />
      </mesh>
      <mesh position={[0.6, 0.8, 0]} castShadow>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial color="#d4a574" roughness={0.6} />
      </mesh>
      
      <mesh position={[0, 1.65, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.15, 12]} />
        <meshStandardMaterial color="#d4a574" roughness={0.5} />
      </mesh>
      
      <mesh position={[0, 1.85, 0]} castShadow>
        <sphereGeometry args={[0.25, 20, 20]} />
        <meshStandardMaterial color="#d4a574" roughness={0.4} />
      </mesh>
      
      <mesh position={[0, 1.85, 0.22]} castShadow>
        <boxGeometry args={[0.08, 0.12, 0.1]} />
        <meshStandardMaterial color="#c89968" roughness={0.5} />
      </mesh>
      
      <mesh position={[-0.08, 1.9, 0.2]} castShadow>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#2c1810" />
      </mesh>
      <mesh position={[0.08, 1.9, 0.2]} castShadow>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#2c1810" />
      </mesh>
      
      <mesh position={[0, 2.05, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.3, 0.25, 20]} />
        <meshStandardMaterial color={outfit.hat} roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.2, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.45, 0.08, 20]} />
        <meshStandardMaterial color={outfit.hat} roughness={0.8} />
      </mesh>
      
      <mesh position={[0, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.41, 0.41, 0.1, 16]} />
        <meshStandardMaterial color="#654321" roughness={0.6} metalness={0.3} />
      </mesh>
      
      <mesh position={[0, 0.95, 0.42]} castShadow>
        <boxGeometry args={[0.15, 0.12, 0.03]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
      </mesh>
      
      {(type === 'lawman' || type === 'outlaw') && (
        <>
          <mesh position={[0.45, 0.8, 0]} castShadow rotation={[0, 0, -0.3]}>
            <cylinderGeometry args={[0.08, 0.08, 0.4, 12]} />
            <meshStandardMaterial color="#654321" roughness={0.7} />
          </mesh>
          <mesh position={[0.48, 1.05, 0]} castShadow>
            <boxGeometry args={[0.08, 0.15, 0.05]} />
            <meshStandardMaterial color="#8b4513" roughness={0.6} />
          </mesh>
        </>
      )}
      
      {type === 'lawman' && (
        <mesh position={[0, 1.4, 0.37]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.02, 5]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.1} />
        </mesh>
      )}
      
      {type === 'outlaw' && (
        <mesh position={[0, 1.75, 0.2]} castShadow>
          <boxGeometry args={[0.3, 0.15, 0.05]} />
          <meshStandardMaterial color="#1c1917" roughness={0.8} />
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
        <group position={[position[0], position[1] + 2.5, position[2]]}>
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
          position={[position[0], position[1] + 3, position[2]]}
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
