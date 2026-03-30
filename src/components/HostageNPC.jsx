import { useRef } from 'react'
import { useCylinder } from '@react-three/cannon'
import { Text } from '@react-three/drei'

export default function HostageNPC({ position, name, onRescue }) {
  const groupRef = useRef()
  const [ref] = useCylinder(() => ({
    mass: 0,
    position: position,
    args: [0.4, 0.4, 1.8, 8],
    type: 'Static'
  }))

  const handleInteract = () => {
    if (onRescue) {
      onRescue(name)
    }
  }

  return (
    <group ref={groupRef} position={position} onClick={handleInteract}>
      {/* Rehine - Bağlı */}
      <mesh ref={ref} castShadow receiveShadow>
        <capsuleGeometry args={[0.4, 1.2, 12, 24]} />
        <meshStandardMaterial color="#8b7355" roughness={0.7} />
      </mesh>
      
      {/* İpler */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <torusGeometry args={[0.45, 0.05, 8, 16]} />
        <meshStandardMaterial color="#654321" />
      </mesh>
      
      {/* Kafa */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <sphereGeometry args={[0.28, 20, 20]} />
        <meshStandardMaterial color="#d4a574" roughness={0.4} />
      </mesh>
      
      {/* Ağız bağı */}
      <mesh position={[0, 1.2, 0.25]} castShadow>
        <boxGeometry args={[0.4, 0.1, 0.1]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      
      <Text
        position={[0, 2.5, 0]}
        fontSize={0.25}
        color="#ff8800"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.04}
        outlineColor="black"
      >
        {name} (REHİNE)
      </Text>
      
      <Text
        position={[0, 2, 0]}
        fontSize={0.2}
        color="#00ff00"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.03}
        outlineColor="black"
      >
        [E] Kurtar
      </Text>
    </group>
  )
}
