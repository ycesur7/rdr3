import { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/cannon'
import { PointerLockControls } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import World3D from './World3D'
import Player3D from './Player3D'
import StoryUI from './StoryUI'
import CinematicScene from './CinematicScene'
import DialogueSystem from './DialogueSystem'
import InventorySystem from './InventorySystem'
import DayNightCycle from './DayNightCycle'
import WantedSystem from './WantedSystem'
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
  const [questActive, setQuestActive] = useState(false)
  const [visitedLocations, setVisitedLocations] = useState([])
  const [showInventory, setShowInventory] = useState(false)
  const [timeOfDay, setTimeOfDay] = useState(12)
  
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
    
    const handleToggleInventory = () => {
      setShowInventory(prev => !prev)
      if (!showInventory) {
        document.exitPointerLock()
      }
    }
    
    window.addEventListener('npcInteract', handleNPCInteract)
    window.addEventListener('showNPCDialogue', handleShowDialogue)
    window.addEventListener('toggleInventory', handleToggleInventory)
    return () => {
      window.removeEventListener('npcInteract', handleNPCInteract)
      window.removeEventListener('showNPCDialogue', handleShowDialogue)
      window.removeEventListener('toggleInventory', handleToggleInventory)
    }
  }, [showInventory])

  useEffect(() => {
    // İlk sinematik
    if (currentChapter === 1 && currentMission === 0) {
      setShowCinematic(true)
    }
    // Görev değiştiğinde hedefleri sıfırla
    setObjectivesCompleted([])
    setEnemiesDefeated(0)
  }, [currentChapter, currentMission])

  // Görev tamamlama kontrolü - GERÇEKÇİ
  useEffect(() => {
    if (!mission || !gameStarted || showCinematic || !questActive) return
    
    let completed = false
    
    if (mission.type === 'combat' && mission.enemies) {
      // Tüm düşmanlar öldürüldü mü?
      if (enemiesDefeated >= mission.enemies.length) {
        completed = true
      }
    } else if (mission.type === 'travel' && mission.location) {
      // Hedefe ulaşıldı mı?
      if (visitedLocations.includes(mission.location)) {
        completed = true
      }
    } else if (mission.type === 'rescue' || mission.type === 'heist') {
      // Manuel tamamlama - oyuncu M tuşuna basmalı
      // veya belirli hedefler tamamlanmalı
    }
    
    if (completed) {
      handleMissionComplete(mission.rewards)
      setQuestActive(false)
    }
  }, [enemiesDefeated, visitedLocations, mission, gameStarted, showCinematic, questActive])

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
    setQuestActive(true)
    setShowDialogue(false)
    setCurrentNPC(null)
  }
  
  const handleLocationVisit = (locationName) => {
    setVisitedLocations(prev => [...prev, locationName])
  }
  
  const handleManualComplete = () => {
    if (questActive && mission) {
      handleMissionComplete(mission.rewards)
      setQuestActive(false)
    }
  }

  return (
    <div className="w-full h-full relative">
      {/* Envanter Sistemi */}
      {showInventory && (
        <InventorySystem
          onClose={() => setShowInventory(false)}
        />
      )}
      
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
            {/* Gece/Gündüz Döngüsü */}
            <DayNightCycle onTimeChange={setTimeOfDay} />
            
            {/* Fizik Dünyası */}
            <Physics gravity={[0, -30, 0]} iterations={10}>
              <World3D 
                mission={mission} 
                onEnemyDefeated={handleEnemyDefeated}
                onLocationVisit={handleLocationVisit}
                timeOfDay={timeOfDay}
              />
              <Player3D 
                onMissionComplete={handleManualComplete} 
                mission={mission}
                questActive={questActive}
              />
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
            questActive={questActive}
            onManualComplete={handleManualComplete}
            timeOfDay={timeOfDay}
          />
          
          {/* Wanted System */}
          <WantedSystem />
        </>
      )}
    </div>
  )
}
