import { useRef, useEffect, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useSphere } from '@react-three/cannon'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import useGameStore from '../store/gameStore'
import Bullet3D from './Bullet3D'
import audioSystem from '../systems/AudioSystem'

const keys = { w: false, a: false, s: false, d: false, shift: false }

export default function Player3D({ mission, questActive, onMissionComplete }) {
  const { camera } = useThree()
  const { player, fireWeapon, reloadWeapon, takeDamage } = useGameStore()
  
  const [ref, api] = useSphere(() => ({
    mass: 80,
    position: [0, 2, 0],
    args: [0.5],
    fixedRotation: true,
    linearDamping: 0.9,
    angularDamping: 0.99
  }))

  const velocity = useRef([0, 0, 0])
  const position = useRef([0, 2, 0])
  const [bullets, setBullets] = useState([])
  const [muzzleFlash, setMuzzleFlash] = useState(false)
  const [isGrounded, setIsGrounded] = useState(true)
  const [nearbyNPC, setNearbyNPC] = useState(null)
  const [nearbyHorse, setNearbyHorse] = useState(null)
  const [isOnHorse, setIsOnHorse] = useState(false)
  const [thirdPerson, setThirdPerson] = useState(false)
  const speed = useRef(0)

  useEffect(() => {
    const unsubVelocity = api.velocity.subscribe((v) => (velocity.current = v))
    const unsubPosition = api.position.subscribe((p) => {
      position.current = p
      // Yere temas kontrolü - daha hassas
      setIsGrounded(Math.abs(v[1]) < 1 && p[1] < 2.2)
    })
    
    // NPC'lerden gelen ateş
    const handleNPCShoot = (event) => {
      const { from, damage } = event.detail
      const distance = Math.sqrt(
        Math.pow(from[0] - position.current[0], 2) +
        Math.pow(from[2] - position.current[2], 2)
      )
      
      // Mesafe kontrolü ve isabet şansı
      if (distance < 50 && Math.random() < 0.3) {
        takeDamage(damage)
        audioSystem.playHitSound()
        console.log('NPC saldırdı! Hasar:', damage, 'Kalan can:', player.health - damage)
      }
    }
    
    window.addEventListener('npcShoot', handleNPCShoot)

    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase()
      if (key in keys) keys[key] = true
      
      if (key === 'shift') keys.shift = true
      
      // Zıplama - sadece yerdeyken - DÜZELTİLDİ
      if (key === ' ') {
        console.log('Space basıldı, isGrounded:', isGrounded, 'Y velocity:', velocity.current[1], 'Y pos:', position.current[1])
        if (isGrounded || Math.abs(velocity.current[1]) < 1) {
          api.velocity.set(velocity.current[0], 12, velocity.current[2])
          console.log('Zıpladı!')
        }
      }
      
      if (key === 'r') {
        reloadWeapon()
        audioSystem.playReload()
      }
      
      // E tuşu ile NPC etkileşimi
      if (key === 'e') {
        if (nearbyNPC) {
          window.dispatchEvent(new CustomEvent('npcInteract', {
            detail: { npcName: nearbyNPC }
          }))
        } else if (nearbyHorse && !isOnHorse) {
          setIsOnHorse(true)
          console.log('Ata bindin!')
        }
      }
      
      // F tuşu ile attan in
      if (key === 'f' && isOnHorse) {
        setIsOnHorse(false)
        console.log('Attan indin!')
      }
      
      // Alt tuşu ile kamera değiştir
      if (key === 'alt') {
        setThirdPerson(prev => !prev)
      }
      
      // M tuşu ile görevi tamamla (eğer koşullar sağlandıysa)
      if (key === 'm' && questActive) {
        onMissionComplete()
      }
      
      // I tuşu ile envanter
      if (key === 'i') {
        window.dispatchEvent(new CustomEvent('toggleInventory'))
      }
      
      if (key === '1') useGameStore.getState().switchWeapon('revolver')
      if (key === '2') useGameStore.getState().switchWeapon('repeater')
      if (key === '3') useGameStore.getState().switchWeapon('shotgun')
      if (key === '4') useGameStore.getState().switchWeapon('rifle')
    }

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase()
      if (key in keys) keys[key] = false
      if (key === 'shift') keys.shift = false
    }

    const handleMouseDown = (e) => {
      if (e.button === 0) {
        const weaponData = player.weapons[player.currentWeapon]
        if (weaponData.ammo <= 0) return
        
        fireWeapon()
        audioSystem.playGunshot(player.currentWeapon)
        
        const direction = new THREE.Vector3(0, 0, -1)
        direction.applyQuaternion(camera.quaternion)
        
        setBullets(prev => [...prev, {
          id: Date.now() + Math.random(),
          position: [
            position.current[0] + direction.x * 2,
            position.current[1] + 1.6,
            position.current[2] + direction.z * 2
          ],
          direction: { x: direction.x, y: direction.y, z: direction.z },
          damage: weaponData.damage,
          owner: 'player'
        }])
        
        setMuzzleFlash(true)
        setTimeout(() => setMuzzleFlash(false), 80)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('mousedown', handleMouseDown)

    return () => {
      unsubVelocity()
      unsubPosition()
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('npcShoot', handleNPCShoot)
    }
  }, [api, camera, player, fireWeapon, reloadWeapon, isGrounded, nearbyNPC, nearbyHorse, isOnHorse, questActive, onMissionComplete, takeDamage])

  // NPC ve At yakınlık kontrolü
  useFrame(({ scene }) => {
    // Kamera pozisyonu - 3. şahıs veya 1. şahıs
    if (thirdPerson) {
      const offset = new THREE.Vector3(0, 3, 5)
      offset.applyQuaternion(camera.quaternion)
      camera.position.set(
        position.current[0] + offset.x,
        position.current[1] + offset.y,
        position.current[2] + offset.z
      )
    } else {
      camera.position.set(
        position.current[0],
        position.current[1] + 1.6,
        position.current[2]
      )
    }
    
    let closestNPC = null
    let closestNPCDistance = 5
    let closestHorse = null
    let closestHorseDistance = 5

    scene.traverse((obj) => {
      if (obj.userData.npcName && obj.userData.npcType !== 'outlaw') {
        const distance = Math.sqrt(
          Math.pow(obj.position.x - position.current[0], 2) +
          Math.pow(obj.position.z - position.current[2], 2)
        )
        
        if (distance < closestNPCDistance) {
          closestNPCDistance = distance
          closestNPC = obj.userData.npcName
        }
      }
      
      if (obj.userData.horseName) {
        const distance = Math.sqrt(
          Math.pow(obj.position.x - position.current[0], 2) +
          Math.pow(obj.position.z - position.current[2], 2)
        )
        
        if (distance < closestHorseDistance) {
          closestHorseDistance = distance
          closestHorse = obj.userData.horseName
        }
      }
    })

    setNearbyNPC(closestNPC)
    setNearbyHorse(closestHorse)
  })

  useFrame(() => {
    const direction = new THREE.Vector3()
    // W ileri (negatif Z), S geri (pozitif Z)
    const frontVector = new THREE.Vector3(0, 0, -(Number(keys.w) - Number(keys.s)))
    // D sağa (pozitif X), A sola (negatif X) - DOĞRU SIRA
    const sideVector = new THREE.Vector3(Number(keys.d) - Number(keys.a), 0, 0)

    const currentSpeed = isOnHorse ? 35 : (keys.shift ? 25 : 15)
    speed.current = currentSpeed

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(currentSpeed)
      .applyEuler(camera.rotation)

    api.velocity.set(direction.x, velocity.current[1], direction.z)
    
    // Rotasyonu sıfırla
    api.angularVelocity.set(0, 0, 0)
    
    // Ayak/At sesi - hareket halindeyken
    if ((keys.w || keys.a || keys.s || keys.d) && isGrounded) {
      if (Math.random() < 0.05) {
        if (isOnHorse) {
          audioSystem.playHorseGallop()
        } else {
          audioSystem.playFootstep()
        }
      }
    }
  })

  return (
    <>
      {/* NPC Etkileşim İpucu */}
      {nearbyNPC && (
        <group position={[position.current[0], position.current[1] + 2.5, position.current[2]]}>
          <Text
            fontSize={0.3}
            color="#ffff00"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.05}
            outlineColor="black"
          >
            [E] {nearbyNPC} ile konuş
          </Text>
        </group>
      )}
      
      {/* At Binme İpucu */}
      {nearbyHorse && !isOnHorse && (
        <group position={[position.current[0], position.current[1] + 3, position.current[2]]}>
          <Text
            fontSize={0.3}
            color="#00ff00"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.05}
            outlineColor="black"
          >
            [E] {nearbyHorse} ata bin
          </Text>
        </group>
      )}
      
      {/* Attan İnme İpucu */}
      {isOnHorse && (
        <group position={[position.current[0], position.current[1] + 3, position.current[2]]}>
          <Text
            fontSize={0.3}
            color="#ff8800"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.05}
            outlineColor="black"
          >
            [F] Attan in | Hız: {speed.current.toFixed(0)} km/h
          </Text>
        </group>
      )}
      
      {/* Kamera Modu İpucu */}
      <group position={[position.current[0], position.current[1] + 3.5, position.current[2]]}>
        <Text
          fontSize={0.2}
          color="#00ffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.03}
          outlineColor="black"
        >
          [Alt] {thirdPerson ? '1. Şahıs' : '3. Şahıs'}
        </Text>
      </group>
      
      <group ref={ref}>
        <mesh castShadow visible={!thirdPerson}>
          <capsuleGeometry args={[0.5, 1.5, 8, 16]} />
          <meshStandardMaterial color="#4a4a4a" />
        </mesh>
        
        {/* 3. Şahıs için detaylı karakter modeli */}
        {thirdPerson && (
          <>
            {/* Bacaklar */}
            <mesh position={[-0.2, -0.5, 0]} castShadow>
              <cylinderGeometry args={[0.15, 0.18, 1, 12]} />
              <meshStandardMaterial color="#2c1810" roughness={0.8} />
            </mesh>
            <mesh position={[0.2, -0.5, 0]} castShadow>
              <cylinderGeometry args={[0.15, 0.18, 1, 12]} />
              <meshStandardMaterial color="#2c1810" roughness={0.8} />
            </mesh>
            
            {/* Gövde */}
            <mesh position={[0, 0.3, 0]} castShadow>
              <cylinderGeometry args={[0.4, 0.45, 1.2, 16]} />
              <meshStandardMaterial color="#4a2511" roughness={0.7} />
            </mesh>
            
            {/* Kollar */}
            <mesh position={[-0.6, 0.3, 0]} castShadow rotation={[0, 0, 0.3]}>
              <cylinderGeometry args={[0.12, 0.14, 0.8, 12]} />
              <meshStandardMaterial color="#4a2511" roughness={0.7} />
            </mesh>
            <mesh position={[0.6, 0.3, 0]} castShadow rotation={[0, 0, -0.3]}>
              <cylinderGeometry args={[0.12, 0.14, 0.8, 12]} />
              <meshStandardMaterial color="#4a2511" roughness={0.7} />
            </mesh>
            
            {/* Kafa */}
            <mesh position={[0, 1.1, 0]} castShadow>
              <sphereGeometry args={[0.3, 20, 20]} />
              <meshStandardMaterial color="#d4a574" roughness={0.4} />
            </mesh>
            
            {/* Şapka */}
            <mesh position={[0, 1.4, 0]} castShadow>
              <cylinderGeometry args={[0.4, 0.35, 0.2, 20]} />
              <meshStandardMaterial color="#3a1810" roughness={0.8} />
            </mesh>
            <mesh position={[0, 1.55, 0]} castShadow>
              <cylinderGeometry args={[0.55, 0.5, 0.08, 20]} />
              <meshStandardMaterial color="#3a1810" roughness={0.8} />
            </mesh>
          </>
        )}
        
        {muzzleFlash && (
          <>
            <pointLight position={[0.5, 0.5, -1.5]} color="#ff8800" intensity={20} distance={15} />
            <mesh position={[0.5, 0.5, -1.5]}>
              <sphereGeometry args={[0.5, 16, 16]} />
              <meshBasicMaterial color="#ff6600" transparent opacity={0.8} />
            </mesh>
          </>
        )}
      </group>
      
      {bullets.map(bullet => (
        <Bullet3D
          key={bullet.id}
          position={bullet.position}
          direction={bullet.direction}
          damage={bullet.damage}
          owner={bullet.owner}
          onHit={(target, expired) => setBullets(prev => prev.filter(b => b.id !== bullet.id))}
        />
      ))}
    </>
  )
}
