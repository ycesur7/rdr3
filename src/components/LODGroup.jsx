import { useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'

export default function LODGroup({ children, position, maxDistance = 100 }) {
  const { camera } = useThree()
  const [visible, setVisible] = useState(true)

  useFrame(() => {
    const distance = Math.sqrt(
      Math.pow(camera.position.x - position[0], 2) +
      Math.pow(camera.position.z - position[2], 2)
    )
    
    setVisible(distance < maxDistance)
  })

  if (!visible) return null

  return <>{children}</>
}
