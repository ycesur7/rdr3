import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useCylinder } from '@react-three/cannon'
import { Text } from '@react-three/drei'

export default function NPC3D({ type, position, name, health: initialHealth = 100, onKilled, isBoss = false }) {
  const groupRef = useRef()
  const [ref, api] = useCylinder(() => ({
    mass: 70,
    position: position,
    args: [0.4, 0.4, 1.8, 8],
    type: type === 'civilian' ? 'Static' : 'Kinematic',
    material: { friction: 0.9 }
  }))

  const [health, setHealth] = useState(initialHealth)
  const [npcState, setNpcState] = useState('idle')
  const [isDead, setIsDead] = useState(false)
  const [isAggressive, setIsAggressive] = useState(type === 'outlaw')
  const shootCooldown = useRef(0)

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
        
        // Saldırıya uğradı - karşılık ver!
        if (!isAggressive && type !== 'civilian') {
          setIsAggressive(true)
          setNpcState('combat')
        }
        
        if (newHealth <= 0) {
          setIsDead(true)
          setNpcState('dead')
          if (onKilled) {
            setTimeout(() => onKilled(), 100)
          }
        } else {
          setNpcState('hurt')
          setTimeout(() => setNpcState(isAggressive ? 'combat' : 'idle'), 500)
        }
      }
    }
    
    const handleInteract = (event) => {
      if (event.detail.npcName === name && type !== 'outlaw' && !isAggressive) {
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
  }, [health, isDead, name, onKilled, type, isAggressive])

  useFrame((state, delta) => {
    if (groupRef.current && npcState === 'idle' && !isDead) {
      // Hafif nefes animasyonu
      groupRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02
      
      // Rastgele etrafına bakma
      if (Math.random() < 0.01) {
        groupRef.current.rotation.y += (Math.random() - 0.5) * 0.5
      }
    }
    
    if (isDead && groupRef.current) {
      groupRef.current.rotation.x = Math.min(groupRef.current.rotation.x + 0.05, Math.PI / 2)
    }
    
    // Saldırgan NPC'ler oyuncuya ateş eder
    if (isAggressive && !isDead && npcState === 'combat') {
      shootCooldown.current -= delta
      
      if (shootCooldown.current <= 0) {
        // Oyuncuya ateş et
        window.dispatchEvent(new CustomEvent('npcShoot', {
          detail: {
            from: position,
            npcName: name,
            damage: isBoss ? 25 : 15
          }
        }))
        
        shootCooldown.current = isBoss ? 1.5 : (2 + Math.random() * 2) // Boss daha hızlı ateş eder
      }
    }
  })

  if (isDead && health <= -50) {
    return null
  }

  return (
    <group ref={groupRef} position={position}>
      {/* Ana Gövde - Daha Detaylı */}
      <mesh ref={ref} userData={{ npcName: name, npcType: type }} castShadow receiveShadow>
        <capsuleGeometry args={[0.4, 1.2, 12, 24]} />
        <meshStandardMaterial 
          color={outfit.body} 
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>
      
      {/* Bacaklar - Daha Gerçekçi */}
      <mesh position={[-0.2, -0.5, 0]} castShadow receiveShadow>
        <capsuleGeometry args={[0.14, 0.8, 8, 16]} />
        <meshStandardMaterial color={outfit.pants} roughness={0.8} />
      </mesh>
      <mesh position={[0.2, -0.5, 0]} castShadow receiveShadow>
        <capsuleGeometry args={[0.14, 0.8, 8, 16]} />
        <meshStandardMaterial color={outfit.pants} roughness={0.8} />
      </mesh>
      
      {/* Ayakkabılar */}
      <mesh position={[-0.2, -1.05, 0.1]} castShadow>
        <boxGeometry args={[0.22, 0.15, 0.35]} />
        <meshStandardMaterial color="#3a1810" roughness={0.6} />
      </mesh>
      <mesh position={[0.2, -1.05, 0.1]} castShadow>
        <boxGeometry args={[0.22, 0.15, 0.35]} />
        <meshStandardMaterial color="#3a1810" roughness={0.6} />
      </mesh>
      
      {/* Kollar - Daha Detaylı */}
      <mesh position={[-0.55, 0.3, 0]} castShadow rotation={[0, 0, 0.2]}>
        <capsuleGeometry args={[0.11, 0.7, 8, 16]} />
        <meshStandardMaterial color={outfit.body} roughness={0.7} />
      </mesh>
      <mesh position={[0.55, 0.3, 0]} castShadow rotation={[0, 0, -0.2]}>
        <capsuleGeometry args={[0.11, 0.7, 8, 16]} />
        <meshStandardMaterial color={outfit.body} roughness={0.7} />
      </mesh>
      
      {/* Eller */}
      <mesh position={[-0.6, -0.15, 0]} castShadow>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial color="#d4a574" roughness={0.5} />
      </mesh>
      <mesh position={[0.6, -0.15, 0]} castShadow>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial color="#d4a574" roughness={0.5} />
      </mesh>
      
      {/* Boyun */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.14, 0.2, 12]} />
        <meshStandardMaterial color="#d4a574" roughness={0.5} />
      </mesh>
      
      {/* Kafa - Daha Detaylı */}
      <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshStandardMaterial color="#d4a574" roughness={0.4} />
      </mesh>
      
      {/* Burun */}
      <mesh position={[0, 1.3, 0.25]} castShadow>
        <coneGeometry args={[0.06, 0.12, 8]} />
        <meshStandardMaterial color="#c89060" roughness={0.5} />
      </mesh>
      
      {/* Gözler */}
      <mesh position={[-0.1, 1.35, 0.22]} castShadow>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0.1, 1.35, 0.22]} castShadow>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      
      {/* Şapka - Kovboy Şapkası */}
      <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.32, 0.25, 24]} />
        <meshStandardMaterial color={outfit.hat} roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.72, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.5, 0.08, 24]} />
        <meshStandardMaterial color={outfit.hat} roughness={0.8} />
      </mesh>
      
      {/* Yelek/Vest */}
      <mesh position={[0, 0.5, 0.05]} castShadow>
        <boxGeometry args={[0.7, 0.8, 0.3]} />
        <meshStandardMaterial color={outfit.vest} roughness={0.6} />
      </mesh>
      
      {/* Silah - Lawman ve Outlaw için */}
      {(type === 'lawman' || type === 'outlaw') && (
        <>
          <mesh position={[0.5, 0.2, 0.3]} castShadow rotation={[0, 0, -0.5]}>
            <cylinderGeometry args={[0.05, 0.05, 0.5, 12]} />
            <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0.65, 0.35, 0.3]} castShadow rotation={[0, 0, -0.5]}>
            <cylinderGeometry args={[0.08, 0.06, 0.15, 12]} />
            <meshStandardMaterial color="#654321" roughness={0.7} />
          </mesh>
        </>
      )}
      
      {/* Sheriff Rozeti */}
      {type === 'lawman' && (
        <mesh position={[-0.15, 0.7, 0.42]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.02, 6]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.1} emissive="#d4af37" emissiveIntensity={0.3} />
        </mesh>
      )}
      
      {/* Boss Halo */}
      {isBoss && (
        <mesh position={[0, 2.2, 0]} castShadow rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.35, 0.06, 12, 24]} />
          <meshStandardMaterial 
            color="#ff0000" 
            emissive="#ff0000" 
            emissiveIntensity={0.8}
            metalness={0.5}
          />
        </mesh>
      )}
      
      {/* Saldırgan göstergesi */}
      {isAggressive && !isDead && (
        <mesh position={[0, 2.5, 0]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshBasicMaterial color="#ff0000" />
        </mesh>
      )}
      
      {/* İsim Etiketi - Daha Görünür */}
      <Text
        position={[0, 2.8, 0]}
        fontSize={isBoss ? 0.3 : 0.22}
        color={isBoss ? '#ff0000' : type === 'lawman' ? '#4488ff' : type === 'outlaw' ? '#ff4444' : '#ffffff'}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.04}
        outlineColor="black"
        font="https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Me5WZLCzYlKw.ttf"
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
