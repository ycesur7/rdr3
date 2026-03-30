import { useRef, useEffect, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useSphere } from '@react-three/cannon'
import * as THREE from 'three'

export default function Bullet3D({ position, direction, damage, owner, onHit }) {
  const { scene } = useThree()
  const [ref, api] = useSphere(() => ({
    mass: 0.01,
    position: position,
    args: [0.1],
    collisionFilterGroup: 2,
    collisionFilterMask: 1
  }))

  const velocity = 100
  const lifetime = useRef(2.0)
  const trailPoints = useRef([])
  const currentPos = useRef(position)
  const [hasHit, setHasHit] = useState(false)

  useEffect(() => {
    // İlk hız
    api.velocity.set(
      direction.x * velocity,
      direction.y * velocity,
      direction.z * velocity
    )
    
    // Pozisyon takibi
    const unsubscribe = api.position.subscribe(p => {
      currentPos.current = p
    })
    
    return () => unsubscribe()
  }, [api, direction])

  useFrame((state, delta) => {
    if (hasHit) return
    
    lifetime.current -= delta

    if (lifetime.current <= 0) {
      onHit(null, true)
      return
    }

    // NPC çarpışma kontrolü
    scene.traverse((obj) => {
      if (obj.userData.npcName && !hasHit) {
        const distance = Math.sqrt(
          Math.pow(obj.position.x - currentPos.current[0], 2) +
          Math.pow(obj.position.y - currentPos.current[1], 2) +
          Math.pow(obj.position.z - currentPos.current[2], 2)
        )
        
        if (distance < 0.8) {
          // NPC'ye hasar ver
          window.dispatchEvent(new CustomEvent('npcDamage', {
            detail: {
              targetId: obj.userData.npcName,
              damage: damage
            }
          }))
          
          setHasHit(true)
          onHit(obj.userData.npcName, false)
        }
      }
    })

    // İz efekti için pozisyon kaydet
    if (ref.current) {
      const pos = ref.current.position
      trailPoints.current.push(new THREE.Vector3(pos.x, pos.y, pos.z))
      if (trailPoints.current.length > 10) {
        trailPoints.current.shift()
      }
    }
  })

  if (hasHit) return null

  return (
    <group>
      {/* Mermi */}
      <mesh ref={ref}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial
          color={owner === 'player' ? '#ffd700' : '#ff4444'}
          emissive={owner === 'player' ? '#ffaa00' : '#ff0000'}
          emissiveIntensity={2}
        />
      </mesh>

      {/* Parlama efekti */}
      <pointLight
        position={position}
        color={owner === 'player' ? '#ffd700' : '#ff4444'}
        intensity={2}
        distance={5}
      />
      
      {/* İz efekti */}
      {trailPoints.current.length > 1 && (
        <line>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={trailPoints.current.length}
              array={new Float32Array(trailPoints.current.flatMap(p => [p.x, p.y, p.z]))}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#ffaa00" opacity={0.5} transparent />
        </line>
      )}
    </group>
  )
}
