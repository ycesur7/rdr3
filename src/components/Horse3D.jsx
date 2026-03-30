import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useBox } from '@react-three/cannon'
import { Text } from '@react-three/drei'
import audioSystem from '../systems/AudioSystem'

export default function Horse3D({ position, name = 'Buell' }) {
  const [ref, api] = useBox(() => ({
    mass: 500,
    position: position,
    args: [1.5, 2, 2.5]
  }))

  const legRefs = useRef([])
  const tailRef = useRef()
  const neighTimer = useRef(0)

  useFrame((state, delta) => {
    // Bacak animasyonu (yürüme)
    const time = state.clock.elapsedTime
    legRefs.current.forEach((leg, i) => {
      if (leg) {
        leg.rotation.x = Math.sin(time * 5 + i * Math.PI) * 0.3
      }
    })
    
    // Kuyruk sallama
    if (tailRef.current) {
      tailRef.current.rotation.z = Math.sin(time * 3) * 0.2
    }
    
    // Rastgele kişneme
    neighTimer.current -= delta
    if (neighTimer.current <= 0) {
      if (Math.random() < 0.01) {
        audioSystem.playHorseNeigh()
        neighTimer.current = 10 + Math.random() * 20 // 10-30 saniye arası
      }
    }
  })

  return (
    <group>
      <group ref={ref} userData={{ horseName: name }}>
        {/* Gövde */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.5, 1.5, 2.5]} />
          <meshStandardMaterial color="#654321" roughness={0.8} />
        </mesh>
        
        {/* Boyun */}
        <mesh position={[0, 0.5, -1.5]} rotation={[Math.PI / 6, 0, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.5, 1.5, 12]} />
          <meshStandardMaterial color="#654321" />
        </mesh>
        
        {/* Baş */}
        <mesh position={[0, 1.5, -2]} castShadow>
          <boxGeometry args={[0.6, 0.8, 1]} />
          <meshStandardMaterial color="#5a3a20" />
        </mesh>
        
        {/* Kulaklar */}
        <mesh position={[-0.2, 2.1, -1.8]} castShadow>
          <coneGeometry args={[0.15, 0.4, 8]} />
          <meshStandardMaterial color="#5a3a20" />
        </mesh>
        <mesh position={[0.2, 2.1, -1.8]} castShadow>
          <coneGeometry args={[0.15, 0.4, 8]} />
          <meshStandardMaterial color="#5a3a20" />
        </mesh>
        
        {/* Bacaklar */}
        {[
          [-0.5, -1.5, -0.8],
          [0.5, -1.5, -0.8],
          [-0.5, -1.5, 0.8],
          [0.5, -1.5, 0.8]
        ].map((pos, i) => (
          <mesh
            key={i}
            ref={el => legRefs.current[i] = el}
            position={pos}
            castShadow
          >
            <cylinderGeometry args={[0.15, 0.12, 1.5, 8]} />
            <meshStandardMaterial color="#4a3020" />
          </mesh>
        ))}
        
        {/* Kuyruk */}
        <mesh
          ref={tailRef}
          position={[0, 0.5, 1.5]}
          rotation={[Math.PI / 4, 0, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.1, 0.05, 1.5, 8]} />
          <meshStandardMaterial color="#3a2010" />
        </mesh>
        
        {/* Eyer */}
        <mesh position={[0, 0.8, 0]} castShadow>
          <boxGeometry args={[1, 0.3, 1.2]} />
          <meshStandardMaterial color="#8b4513" roughness={0.7} />
        </mesh>
        
        {/* Yele */}
        <mesh position={[0, 1, -1.2]} rotation={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.3, 0.6, 0.8]} />
          <meshStandardMaterial color="#3a2010" />
        </mesh>
      </group>
      
      {/* İsim */}
      <Text
        position={[position[0], position[1] + 3, position[2]]}
        fontSize={0.4}
        color="#ffaa00"
        anchorX="center"
      >
        {name}
      </Text>
    </group>
  )
}
