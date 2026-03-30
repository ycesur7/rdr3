import { useMemo } from 'react'
import { usePlane, useBox } from '@react-three/cannon'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import NPCManager from './NPCManager'
import LODGroup from './LODGroup'
import { FireEffect } from './ParticleEffects'
import WildlifeSystem from './WildlifeSystem'

function Ground() {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    material: { friction: 0.9, restitution: 0 }
  }))

  const groundTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 1024
    const ctx = canvas.getContext('2d')
    
    // Ana toprak rengi
    const gradient = ctx.createRadialGradient(512, 512, 0, 512, 512, 512)
    gradient.addColorStop(0, '#c2b280')
    gradient.addColorStop(0.5, '#b5a572')
    gradient.addColorStop(1, '#a89968')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 1024, 1024)
    
    // Toprak parçacıkları
    for (let i = 0; i < 500; i++) {
      const x = Math.random() * 1024
      const y = Math.random() * 1024
      const size = Math.random() * 4 + 1
      const darkness = Math.random() * 60
      ctx.fillStyle = `rgba(${90 - darkness}, ${70 - darkness}, ${50 - darkness}, ${0.4 + Math.random() * 0.4})`
      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fill()
    }
    
    // Çatlaklar ve çizgiler
    for (let i = 0; i < 100; i++) {
      ctx.strokeStyle = `rgba(70, 50, 30, ${0.3 + Math.random() * 0.4})`
      ctx.lineWidth = 1 + Math.random() * 2
      ctx.beginPath()
      const x1 = Math.random() * 1024
      const y1 = Math.random() * 1024
      ctx.moveTo(x1, y1)
      ctx.lineTo(x1 + (Math.random() - 0.5) * 100, y1 + (Math.random() - 0.5) * 100)
      ctx.stroke()
    }
    
    // Küçük taşlar
    for (let i = 0; i < 300; i++) {
      const x = Math.random() * 1024
      const y = Math.random() * 1024
      const size = Math.random() * 2 + 0.5
      ctx.fillStyle = `rgba(${120 + Math.random() * 40}, ${100 + Math.random() * 30}, ${80 + Math.random() * 20}, ${0.6 + Math.random() * 0.4})`
      ctx.fillRect(x, y, size, size)
    }
    
    // Çim detayları
    for (let i = 0; i < 400; i++) {
      const x = Math.random() * 1024
      const y = Math.random() * 1024
      ctx.strokeStyle = `rgba(${60 + Math.random() * 40}, ${80 + Math.random() * 40}, ${40 + Math.random() * 20}, ${0.2 + Math.random() * 0.3})`
      ctx.lineWidth = 0.5
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + Math.random() * 3 - 1.5, y + Math.random() * 5)
      ctx.stroke()
    }
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(100, 100)
    texture.anisotropy = 16
    return texture
  }, [])

  return (
    <mesh ref={ref} receiveShadow>
      <planeGeometry args={[1000, 1000, 100, 100]} />
      <meshStandardMaterial 
        map={groundTexture}
        roughness={0.95}
        metalness={0}
        normalScale={[0.5, 0.5]}
      />
    </mesh>
  )
}

// Saloon - Fizik collider'lı - KAPILI
function Saloon({ position }) {
  // Duvar collider'ları - KAPIDA AÇIKLIK
  useBox(() => ({ type: 'Static', position: [position[0] - 5, 3, position[2] - 7.5], args: [10, 6, 0.5] }))
  useBox(() => ({ type: 'Static', position: [position[0] + 5, 3, position[2] - 7.5], args: [10, 6, 0.5] }))
  useBox(() => ({ type: 'Static', position: [position[0], 3, position[2] + 7.5], args: [20, 6, 0.5] }))
  useBox(() => ({ type: 'Static', position: [position[0] - 10, 3, position[2]], args: [0.5, 6, 15] }))
  useBox(() => ({ type: 'Static', position: [position[0] + 10, 3, position[2]], args: [0.5, 6, 15] }))

  return (
    <group position={position}>
      {/* Ön duvar - kapı ile bölünmüş */}
      <mesh position={[-5, 3, -7.5]} castShadow receiveShadow>
        <boxGeometry args={[10, 6, 0.5]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>
      <mesh position={[5, 3, -7.5]} castShadow receiveShadow>
        <boxGeometry args={[10, 6, 0.5]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>
      <mesh position={[0, 4.5, -7.5]} castShadow receiveShadow>
        <boxGeometry args={[4, 3, 0.5]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>
      
      {/* Arka duvar */}
      <mesh position={[0, 3, 7.5]} castShadow receiveShadow>
        <boxGeometry args={[20, 6, 0.5]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>
      
      {/* Sol duvar */}
      <mesh position={[-10, 3, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 6, 15]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>
      
      {/* Sağ duvar */}
      <mesh position={[10, 3, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 6, 15]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>
      
      {/* Zemin */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[19.5, 0.2, 14.5]} />
        <meshStandardMaterial color="#654321" />
      </mesh>
      
      {/* Çatı */}
      <mesh position={[0, 6.5, 0]} castShadow>
        <boxGeometry args={[22, 0.5, 16]} />
        <meshStandardMaterial color="#4a2511" />
      </mesh>
      
      {/* Çatı üçgeni */}
      <mesh position={[0, 8, 0]} castShadow>
        <coneGeometry args={[12, 3, 4]} />
        <meshStandardMaterial color="#3a1810" />
      </mesh>
      
      {/* Tabelası */}
      <Text
        position={[0, 5.5, -7.8]}
        fontSize={0.8}
        color="#f5deb3"
        anchorX="center"
        anchorY="middle"
      >
        LUCKY STAR SALOON
      </Text>
      
      {/* Pencereler */}
      <mesh position={[-5, 3.5, -7.6]}>
        <boxGeometry args={[2, 2, 0.1]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.3} />
      </mesh>
      <mesh position={[5, 3.5, -7.6]}>
        <boxGeometry args={[2, 2, 0.1]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.3} />
      </mesh>
      
      {/* Kapı - GEÇİLEBİLİR */}
      <mesh position={[0, 1.5, -7.3]}>
        <boxGeometry args={[2.5, 3.5, 0.1]} />
        <meshStandardMaterial color="#4a2511" roughness={0.7} transparent opacity={0.9} />
      </mesh>
      
      {/* Veranda */}
      <mesh position={[0, 3.2, -9]} castShadow>
        <boxGeometry args={[18, 0.3, 2]} />
        <meshStandardMaterial color="#4a2511" />
      </mesh>
      
      {/* Veranda direkleri */}
      {[-8, -4, 4, 8].map((x, i) => (
        <mesh key={i} position={[x, 1.5, -9]} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 3, 8]} />
          <meshStandardMaterial color="#654321" />
        </mesh>
      ))}
    </group>
  )
}

// Banka - Fizik collider'lı - KAPILI
function Bank({ position }) {
  // Duvar collider'ları - KAPIDA AÇIKLIK
  useBox(() => ({ type: 'Static', position: [position[0] - 5, 4, position[2] - 7.5], args: [8, 8, 0.5] }))
  useBox(() => ({ type: 'Static', position: [position[0] + 5, 4, position[2] - 7.5], args: [8, 8, 0.5] }))
  useBox(() => ({ type: 'Static', position: [position[0], 6, position[2] - 7.5], args: [4, 4, 0.5] }))
  useBox(() => ({ type: 'Static', position: [position[0], 4, position[2] + 7.5], args: [18, 8, 0.5] }))
  useBox(() => ({ type: 'Static', position: [position[0] - 9, 4, position[2]], args: [0.5, 8, 15] }))
  useBox(() => ({ type: 'Static', position: [position[0] + 9, 4, position[2]], args: [0.5, 8, 15] }))

  return (
    <group position={position}>
      {/* Duvarlar - kapı ile bölünmüş */}
      <mesh position={[-5, 4, -7.5]} castShadow receiveShadow>
        <boxGeometry args={[8, 8, 0.5]} />
        <meshStandardMaterial color="#a0826d" />
      </mesh>
      <mesh position={[5, 4, -7.5]} castShadow receiveShadow>
        <boxGeometry args={[8, 8, 0.5]} />
        <meshStandardMaterial color="#a0826d" />
      </mesh>
      <mesh position={[0, 6, -7.5]} castShadow receiveShadow>
        <boxGeometry args={[4, 4, 0.5]} />
        <meshStandardMaterial color="#a0826d" />
      </mesh>
      <mesh position={[0, 4, 7.5]} castShadow receiveShadow>
        <boxGeometry args={[18, 8, 0.5]} />
        <meshStandardMaterial color="#a0826d" />
      </mesh>
      <mesh position={[-9, 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 8, 15]} />
        <meshStandardMaterial color="#a0826d" />
      </mesh>
      <mesh position={[9, 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 8, 15]} />
        <meshStandardMaterial color="#a0826d" />
      </mesh>
      
      {/* Zemin */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[17.5, 0.2, 14.5]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>
      
      {/* Çatı */}
      <mesh position={[0, 8.5, 0]} castShadow>
        <boxGeometry args={[20, 0.8, 16]} />
        <meshStandardMaterial color="#654321" />
      </mesh>
      
      {/* Sütunlar */}
      {[-6, -2, 2, 6].map((x, i) => (
        <mesh key={i} position={[x, 4, -7.8]} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 8, 12]} />
          <meshStandardMaterial color="#f5f5dc" />
        </mesh>
      ))}
      
      {/* BANK yazısı */}
      <Text
        position={[0, 7, -7.9]}
        fontSize={1}
        color="#d4af37"
        anchorX="center"
        anchorY="middle"
      >
        VALENTINE BANK
      </Text>
      
      {/* Kapı - GEÇİLEBİLİR */}
      <mesh position={[0, 2, -7.3]}>
        <boxGeometry args={[3, 4, 0.1]} />
        <meshStandardMaterial color="#3a1810" roughness={0.7} transparent opacity={0.9} />
      </mesh>
    </group>
  )
}

// Şerif Ofisi - KAPILI
function SheriffOffice({ position }) {
  // Duvar collider'ları - KAPIDA AÇIKLIK
  useBox(() => ({ type: 'Static', position: [position[0] - 4, 2.5, position[2] - 6], args: [7, 5, 0.5] }))
  useBox(() => ({ type: 'Static', position: [position[0] + 4, 2.5, position[2] - 6], args: [7, 5, 0.5] }))
  useBox(() => ({ type: 'Static', position: [position[0], 4, position[2] - 6], args: [2, 2, 0.5] }))
  useBox(() => ({ type: 'Static', position: [position[0], 2.5, position[2] + 6], args: [15, 5, 0.5] }))
  useBox(() => ({ type: 'Static', position: [position[0] - 7.5, 2.5, position[2]], args: [0.5, 5, 12] }))
  useBox(() => ({ type: 'Static', position: [position[0] + 7.5, 2.5, position[2]], args: [0.5, 5, 12] }))

  return (
    <group position={position}>
      {/* Duvarlar - kapı ile bölünmüş */}
      <mesh position={[-4, 2.5, -6]} castShadow receiveShadow>
        <boxGeometry args={[7, 5, 0.5]} />
        <meshStandardMaterial color="#6b5b3d" />
      </mesh>
      <mesh position={[4, 2.5, -6]} castShadow receiveShadow>
        <boxGeometry args={[7, 5, 0.5]} />
        <meshStandardMaterial color="#6b5b3d" />
      </mesh>
      <mesh position={[0, 4, -6]} castShadow receiveShadow>
        <boxGeometry args={[2, 2, 0.5]} />
        <meshStandardMaterial color="#6b5b3d" />
      </mesh>
      <mesh position={[0, 2.5, 6]} castShadow receiveShadow>
        <boxGeometry args={[15, 5, 0.5]} />
        <meshStandardMaterial color="#6b5b3d" />
      </mesh>
      <mesh position={[-7.5, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 5, 12]} />
        <meshStandardMaterial color="#6b5b3d" />
      </mesh>
      <mesh position={[7.5, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 5, 12]} />
        <meshStandardMaterial color="#6b5b3d" />
      </mesh>
      
      {/* Çatı */}
      <mesh position={[0, 5.3, 0]} castShadow>
        <boxGeometry args={[16, 0.5, 13]} />
        <meshStandardMaterial color="#3a1810" />
      </mesh>
      
      {/* Rozet */}
      <mesh position={[0, 4, -6.3]}>
        <cylinderGeometry args={[0.5, 0.5, 0.1, 5]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} />
      </mesh>
      
      <Text
        position={[0, 3, -6.3]}
        fontSize={0.5}
        color="#f5deb3"
      >
        SHERIFF
      </Text>
    </group>
  )
}

function Tree({ position }) {
  useBox(() => ({ type: 'Static', position: [position[0], 2, position[2]], args: [1, 4, 1] }))
  
  return (
    <group position={position}>
      <mesh position={[0, 2, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.7, 4, 8]} />
        <meshStandardMaterial color="#4a3520" roughness={0.9} />
      </mesh>
      <mesh position={[0, 5, 0]} castShadow>
        <sphereGeometry args={[2.5, 16, 16]} />
        <meshStandardMaterial color="#556b2f" roughness={0.8} />
      </mesh>
    </group>
  )
}

function Rock({ position, scale = 1 }) {
  useBox(() => ({ 
    type: 'Static', 
    position: [position[0], position[1] + scale, position[2]], 
    args: [2 * scale, 2 * scale, 2 * scale] 
  }))
  
  return (
    <mesh position={position} castShadow receiveShadow>
      <dodecahedronGeometry args={[1.5 * scale, 1]} />
      <meshStandardMaterial color="#8b7d6b" roughness={1} />
    </mesh>
  )
}

export default function World3D({ mission, onEnemyDefeated, onLocationVisit, timeOfDay }) {
  return (
    <>
      <Ground />
      
      {/* Kasaba binaları - LOD ile */}
      <LODGroup position={[0, 0, -30]} maxDistance={150}>
        <Saloon position={[0, 0, -30]} onVisit={() => onLocationVisit?.('Saloon')} />
      </LODGroup>
      
      <LODGroup position={[30, 0, -30]} maxDistance={150}>
        <Bank position={[30, 0, -30]} onVisit={() => onLocationVisit?.('Bank')} />
      </LODGroup>
      
      <LODGroup position={[-30, 0, -30]} maxDistance={150}>
        <SheriffOffice position={[-30, 0, -30]} onVisit={() => onLocationVisit?.('Sheriff Office')} />
      </LODGroup>
      
      <LODGroup position={[30, 0, 0]} maxDistance={150}>
        <Saloon position={[30, 0, 0]} />
      </LODGroup>
      
      <LODGroup position={[-30, 0, 0]} maxDistance={150}>
        <Saloon position={[-30, 0, 0]} />
      </LODGroup>
      
      <LODGroup position={[0, 0, 30]} maxDistance={150}>
        <Bank position={[0, 0, 30]} />
      </LODGroup>
      
      <LODGroup position={[60, 0, -30]} maxDistance={150}>
        <SheriffOffice position={[60, 0, -30]} />
      </LODGroup>
      
      <LODGroup position={[-60, 0, -30]} maxDistance={150}>
        <Saloon position={[-60, 0, -30]} />
      </LODGroup>
      
      {/* Ağaçlar - LOD ile */}
      <LODGroup position={[-40, 0, -20]} maxDistance={100}>
        <Tree position={[-40, 0, -20]} />
      </LODGroup>
      <LODGroup position={[40, 0, -15]} maxDistance={100}>
        <Tree position={[40, 0, -15]} />
      </LODGroup>
      <LODGroup position={[-45, 0, 40]} maxDistance={100}>
        <Tree position={[-45, 0, 40]} />
      </LODGroup>
      <LODGroup position={[45, 0, 45]} maxDistance={100}>
        <Tree position={[45, 0, 45]} />
      </LODGroup>
      <LODGroup position={[0, 0, 60]} maxDistance={100}>
        <Tree position={[0, 0, 60]} />
      </LODGroup>
      <LODGroup position={[-50, 0, -50]} maxDistance={100}>
        <Tree position={[-50, 0, -50]} />
      </LODGroup>
      <LODGroup position={[50, 0, -50]} maxDistance={100}>
        <Tree position={[50, 0, -50]} />
      </LODGroup>
      <LODGroup position={[-55, 0, 0]} maxDistance={100}>
        <Tree position={[-55, 0, 0]} />
      </LODGroup>
      <LODGroup position={[55, 0, 0]} maxDistance={100}>
        <Tree position={[55, 0, 0]} />
      </LODGroup>
      <LODGroup position={[0, 0, -60]} maxDistance={100}>
        <Tree position={[0, 0, -60]} />
      </LODGroup>
      
      {/* Kayalar - LOD ile */}
      <LODGroup position={[15, 0, 20]} maxDistance={80}>
        <Rock position={[15, 0, 20]} scale={1.2} />
      </LODGroup>
      <LODGroup position={[-20, 0, 25]} maxDistance={80}>
        <Rock position={[-20, 0, 25]} scale={0.8} />
      </LODGroup>
      <LODGroup position={[30, 0, 35]} maxDistance={80}>
        <Rock position={[30, 0, 35]} scale={1.5} />
      </LODGroup>
      <LODGroup position={[-30, 0, -50]} maxDistance={80}>
        <Rock position={[-30, 0, -50]} scale={1} />
      </LODGroup>
      <LODGroup position={[50, 0, 20]} maxDistance={80}>
        <Rock position={[50, 0, 20]} scale={1.3} />
      </LODGroup>
      <LODGroup position={[-50, 0, 30]} maxDistance={80}>
        <Rock position={[-50, 0, 30]} scale={0.9} />
      </LODGroup>
      
      {/* Çitler - sadece yakında */}
      <LODGroup position={[-50, 0, -50]} maxDistance={60}>
        {[...Array(20)].map((_, i) => {
          const pos = [-50 + i * 5, 1, -50]
          useBox(() => ({ type: 'Static', position: pos, args: [0.3, 2, 0.3] }))
          return (
            <mesh key={i} position={pos} castShadow>
              <boxGeometry args={[0.3, 2, 0.3]} />
              <meshStandardMaterial color="#654321" />
            </mesh>
          )
        })}
      </LODGroup>
      
      {/* NPC'ler ve Atlar */}
      <NPCManager mission={mission} onEnemyDefeated={onEnemyDefeated} />
      
      {/* Vahşi Hayvanlar */}
      <WildlifeSystem />
      
      {/* Kamp Ateşleri */}
      <LODGroup position={[-10, 0, -15]} maxDistance={80}>
        <FireEffect position={[-10, 0.5, -15]} />
      </LODGroup>
      <LODGroup position={[15, 0, -20]} maxDistance={80}>
        <FireEffect position={[15, 0.5, -20]} />
      </LODGroup>
      <LODGroup position={[-25, 0, 10]} maxDistance={80}>
        <FireEffect position={[-25, 0.5, 10]} />
      </LODGroup>
      
      {/* Fenerler - Gece için */}
      {timeOfDay && (timeOfDay < 6 || timeOfDay > 18) && (
        <>
          <pointLight position={[0, 3, -30]} intensity={3} distance={15} color="#ff8800" castShadow />
          <pointLight position={[30, 3, -30]} intensity={3} distance={15} color="#ff8800" castShadow />
          <pointLight position={[-30, 3, -30]} intensity={3} distance={15} color="#ff8800" castShadow />
        </>
      )}
      
      <fog attach="fog" args={['#d2b48c', 80, 300]} />
    </>
  )
}
