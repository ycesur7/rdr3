import { useState, useEffect } from 'react'
import NPC3D from './NPC3D'
import Horse3D from './Horse3D'

export default function NPCManager({ mission, onEnemyDefeated }) {
  const [activeEnemies, setActiveEnemies] = useState([])
  
  // Sabit NPC'ler (her zaman görünür)
  const staticNpcs = [
    // Şerifler - KASABA MERKEZİNDE
    { id: 'sheriff1', type: 'lawman', position: [-28, 0, -28], name: 'Şerif Morgan' },
    { id: 'deputy1', type: 'lawman', position: [-32, 0, -32], name: 'Yardımcı Davis' },
    { id: 'deputy2', type: 'lawman', position: [-26, 0, -32], name: 'Yardımcı Miller' },
    
    // Siviller - KASABA MERKEZİNDE
    { id: 'barman', type: 'civilian', position: [2, 0, -28], name: 'Barmen Joe' },
    { id: 'mary', type: 'civilian', position: [-5, 0, -25], name: 'Mary Linton' },
    { id: 'banker', type: 'civilian', position: [32, 0, -28], name: 'Banker Smith' },
    { id: 'john', type: 'civilian', position: [5, 0, -35], name: 'John Marston' },
    { id: 'abigail', type: 'civilian', position: [-10, 0, -35], name: 'Abigail Roberts' },
    { id: 'sadie', type: 'civilian', position: [8, 0, -25], name: 'Sadie Adler' },
    { id: 'charles', type: 'civilian', position: [-15, 0, -25], name: 'Charles Smith' },
    { id: 'hosea', type: 'civilian', position: [15, 0, -35], name: 'Hosea Matthews' },
    { id: 'dutch', type: 'civilian', position: [-8, 0, -30], name: 'Dutch van der Linde' },
    { id: 'micah', type: 'civilian', position: [12, 0, -30], name: 'Micah Bell' },
    { id: 'bill', type: 'civilian', position: [-12, 0, -40], name: 'Bill Williamson' },
    { id: 'javier', type: 'civilian', position: [18, 0, -40], name: 'Javier Escuella' },
    { id: 'lenny', type: 'civilian', position: [-18, 0, -20], name: 'Lenny Summers' },
    { id: 'sean', type: 'civilian', position: [20, 0, -20], name: 'Sean MacGuire' },
    { id: 'tilly', type: 'civilian', position: [-3, 0, -20], name: 'Tilly Jackson' },
    { id: 'karen', type: 'civilian', position: [3, 0, -20], name: 'Karen Jones' },
    { id: 'pearson', type: 'civilian', position: [25, 0, -35], name: 'Simon Pearson' },
    { id: 'strauss', type: 'civilian', position: [28, 0, -25], name: 'Leopold Strauss' },
  ]

  useEffect(() => {
    // Görev düşmanlarını yükle
    if (mission?.enemies) {
      setActiveEnemies(mission.enemies.map((enemy, idx) => ({
        id: `enemy_${mission.id}_${idx}`,
        type: enemy.type === 'boss' ? 'outlaw' : 'outlaw',
        position: enemy.position,
        name: enemy.name || `Haydut ${idx + 1}`,
        health: enemy.health || 100,
        weapon: enemy.weapon,
        isBoss: enemy.type === 'boss'
      })))
    } else {
      setActiveEnemies([])
    }
  }, [mission])

  const handleEnemyKilled = (enemyId) => {
    setActiveEnemies(prev => prev.filter(e => e.id !== enemyId))
    if (onEnemyDefeated) {
      onEnemyDefeated()
    }
  }

  return (
    <>
      {/* Sabit NPC'ler */}
      {staticNpcs.map(npc => (
        <NPC3D key={npc.id} {...npc} />
      ))}
      
      {/* Görev düşmanları */}
      {activeEnemies.map(enemy => (
        <NPC3D 
          key={enemy.id} 
          {...enemy}
          onKilled={() => handleEnemyKilled(enemy.id)}
        />
      ))}
      
      {/* Atlar - KASABA MERKEZİNDE */}
      <Horse3D position={[-2, 0, -20]} name="Buell" />
      <Horse3D position={[5, 0, -22]} name="Rachel" />
      <Horse3D position={[-35, 0, -25]} name="Thunder" />
      <Horse3D position={[35, 0, -25]} name="Dakota" />
      <Horse3D position={[10, 0, -20]} name="Spirit" />
    </>
  )
}
