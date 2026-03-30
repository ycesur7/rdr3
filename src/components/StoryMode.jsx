import { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/cannon'
import { Sky, PointerLockControls } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import World3D from './World3D'
import Player3D from './Player3D'
import StoryUI from './StoryUI'
import CinematicScene from './CinematicScene'
import DialogueSystem from './DialogueSystem'
import useGameStore from '../store/gameStore'
import chapters from '../story/chapters.json'

export default function StoryMode({ onExit }) {
  const [currentChapter, setCurrentChapter] = useState(1)
  const [currentMission, setCurrentMission] = useState(0)
  const [showCinematic, setShowCinematic] = useState(true)
  const [missionComplete, setMissionComplete] = useState(false)
  const [gameStarted, setGameStarted] = useState(false)
  const [objectivesCompleted, setObjectivesCompleted] = useState([])
  const [enemiesDefeated, setEnemiesDefeated] = useState(0)
  const [showDialogue, setShowDialogue] = useState(false)
  const [currentNPC, setCurrentNPC] = useState(null)
  
  const { player, updatePlayer } = useGameStore()

  const mission = chapters.chapters[currentChapter - 1]?.missions[currentMission]

  useEffect(() => {
    // NPC etkileşim dinleyicisi
    const handleNPCInteract = (event) => {
      setCurrentNPC(event.detail.npcName)
      setShowDialogue(true)
      document.exitPointerLock()
    }
    
    const handleShowDialogue = (event) => {
      setCurrentNPC(event.detail.npcName)
      setShowDialogue(true)
      document.exitPointerLock()
    }
    
    window.addEventListener('npcInteract', handleNPCInteract)
    window.addEventListener('showNPCDialogue', handleShowDialogue)
    return () => {
      window.removeEventListener('npcInteract', handleNPCInteract)
      window.removeEventListener('showNPCDialogue', handleShowDialogue)
    }
  }, [])

  useEffect(() => {
    // İlk sinematik
    if (currentChapter === 1 && currentMission === 0) {
      setShowCinematic(true)
    }
    // Görev değiştiğinde hedefleri sıfırla
    setObjectivesCompleted([])
    setEnemiesDefeated(0)
  }, [currentChapter, currentMission])

  // Combat görevleri için düşman sayısı kontrolü - SADECE GÖREV DÜŞMANLARI
  useEffect(() => {
    if (!mission || !gameStarted || showCinematic) return
    
    if (mission.type === 'combat' && mission.enemies) {
      // Görev tamamlanma kontrolü devre dışı - manuel tamamlama
      console.log(`Düşman: ${enemiesDefeated}/${mission.enemies.length}`)
    }
  }, [enemiesDefeated, mission, gameStarted, showCinematic])

  const handleMissionComplete = (rewards) => {
    setMissionComplete(true)
    
    // Ödülleri uygula
    updatePlayer({
      money: player.money + (rewards.money || 0),
      honor: player.honor + (rewards.honor || 0)
    })

    setTimeout(() => {
      setMissionComplete(false)
      
      // Sonraki görev
      const nextMissionIndex = currentMission + 1
      const chapterMissions = chapters.chapters[currentChapter - 1].missions
      
      if (nextMissionIndex < chapterMissions.length) {
        setCurrentMission(nextMissionIndex)
        setShowCinematic(chapterMissions[nextMissionIndex].type === 'cinematic')
      } else {
        // Bölüm tamamlandı
        if (currentChapter < chapters.chapters.length) {
          setCurrentChapter(currentChapter + 1)
          setCurrentMission(0)
          setShowCinematic(true)
        } else {
          // Oyun bitti!
          alert('Oyunu tamamladın! Tebrikler!')
          onExit()
        }
      }
    }, 3000)
  }

  const handleEnemyDefeated = () => {
    setEnemiesDefeated(prev => prev + 1)
  }

  const handleQuestAccept = (npcName) => {
    console.log(`${npcName} görevi kabul edildi!`)
    updatePlayer({ money: player.money + 50 })
  }

  return (
    <div className="w-full h-full relative">
      {/* Diyalog Sistemi */}
      {showDialogue && currentNPC && (
        <DialogueSystem
          npc={currentNPC}
          onClose={() => {
            setShowDialogue(false)
            setCurrentNPC(null)
          }}
          onQuestAccept={handleQuestAccept}
        />
      )}
      
      {/* Sinematik Sahne */}
      {showCinematic && mission?.type === 'cinematic' && (
        <CinematicScene
          mission={mission}
          onComplete={() => {
            setShowCinematic(false)
            setGameStarted(true)
          }}
        />
      )}

      {/* 3D Oyun Dünyası */}
      {!showCinematic && gameStarted && (
        <>
          <Canvas
            shadows
            camera={{ position: [0, 5, 10], fov: 75 }}
            gl={{ 
              antialias: true, 
              alpha: false,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.2
            }}
            dpr={[1, 2]}
          >
            <color attach="background" args={['#87CEEB']} />
            
            {/* Işıklandırma - İYİLEŞTİRİLDİ */}
            <ambientLight intensity={0.6} />
            <directionalLight
              position={[50, 50, 25]}
              intensity={1.8}
              castShadow
              shadow-mapSize={[4096, 4096]}
              shadow-camera-left={-150}
              shadow-camera-right={150}
              shadow-camera-top={150}
              shadow-camera-bottom={-150}
              shadow-bias={-0.0001}
            />
            <hemisphereLight
              skyColor="#87CEEB"
              groundColor="#c2b280"
              intensity={0.5}
            />
            
            {/* Gökyüzü */}
            <Sky
              distance={450000}
              sunPosition={[100, 20, 100]}
              inclination={0.6}
              azimuth={0.25}
            />
            
            {/* Fizik Dünyası */}
            <Physics gravity={[0, -30, 0]} iterations={10}>
              <World3D mission={mission} onEnemyDefeated={handleEnemyDefeated} />
              <Player3D onMissionComplete={handleMissionComplete} mission={mission} />
            </Physics>
            
            {/* Post-Processing Efektleri - İYİLEŞTİRİLDİ */}
            <EffectComposer multisampling={8}>
              <Bloom 
                intensity={0.4} 
                luminanceThreshold={0.92} 
                luminanceSmoothing={0.95}
                mipmapBlur
              />
              <Vignette 
                offset={0.4} 
                darkness={0.4}
              />
            </EffectComposer>
            
            {/* Kamera Kontrolü */}
            <PointerLockControls />
          </Canvas>

          {/* UI Overlay */}
          <StoryUI
            mission={mission}
            player={player}
            onExit={onExit}
            missionComplete={missionComplete}
            objectivesCompleted={objectivesCompleted}
            enemiesDefeated={enemiesDefeated}
            totalEnemies={mission?.enemies?.length || 0}
          />
        </>
      )}
    </div>
  )
}
