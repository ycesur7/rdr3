import { useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function WeatherSystem() {
  const [raindrops, setRaindrops] = useState([])
  const [weather, setWeather] = useState('clear') // clear, rain, storm
  
  useEffect(() => {
    // Rastgele hava durumu değişimi
    const interval = setInterval(() => {
      const rand = Math.random()
      if (rand < 0.7) setWeather('clear')
      else if (rand < 0.9) setWeather('rain')
      else setWeather('storm')
    }, 120000) // 2 dakikada bir
    
    return () => clearInterval(interval)
  }, [])
  
  useEffect(() => {
    if (weather === 'rain' || weather === 'storm') {
      const drops = []
      const count = weather === 'storm' ? 500 : 200
      
      for (let i = 0; i < count; i++) {
        drops.push({
          id: i,
          x: (Math.random() - 0.5) * 200,
          y: Math.random() * 50 + 20,
          z: (Math.random() - 0.5) * 200,
          speed: weather === 'storm' ? 30 : 20
        })
      }
      setRaindrops(drops)
    } else {
      setRaindrops([])
    }
  }, [weather])
  
  return (
    <>
      {/* Yağmur Damlaları */}
      {raindrops.map(drop => (
        <Raindrop key={drop.id} {...drop} />
      ))}
      
      {/* Fırtına Işıkları */}
      {weather === 'storm' && Math.random() < 0.01 && (
        <pointLight
          position={[Math.random() * 100 - 50, 50, Math.random() * 100 - 50]}
          intensity={100}
          distance={200}
          color="#ffffff"
        />
      )}
    </>
  )
}

function Raindrop({ x, y, z, speed }) {
  const ref = useRef()
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.position.y -= speed * delta
      
      if (ref.current.position.y < 0) {
        ref.current.position.y = y
      }
    }
  })
  
  return (
    <mesh ref={ref} position={[x, y, z]}>
      <cylinderGeometry args={[0.02, 0.02, 0.5, 4]} />
      <meshBasicMaterial color="#88ccff" transparent opacity={0.6} />
    </mesh>
  )
}
