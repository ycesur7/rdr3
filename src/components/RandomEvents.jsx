import { useEffect, useState } from 'react'
import NPC3D from './NPC3D'

export default function RandomEvents({ playerPos }) {
  const [activeEvent, setActiveEvent] = useState(null)
  const [eventNPCs, setEventNPCs] = useState([])
  
  useEffect(() => {
    // Her 2 dakikada bir rastgele olay
    const interval = setInterval(() => {
      const rand = Math.random()
      
      if (rand < 0.3) {
        // Yol kesme
        setActiveEvent('ambush')
        setEventNPCs([
          { id: 'ambush1', type: 'outlaw', position: [playerPos[0] + 20, 0, playerPos[2]], name: 'Haydut' },
          { id: 'ambush2', type: 'outlaw', position: [playerPos[0] - 20, 0, playerPos[2]], name: 'Haydut' }
        ])
      } else if (rand < 0.5) {
        // Yardım isteyen
        setActiveEvent('help')
        setEventNPCs([
          { id: 'help1', type: 'civilian', position: [playerPos[0] + 15, 0, playerPos[2] + 15], name: 'Yardıma İhtiyacı Olan' }
        ])
      }
      
      // 30 saniye sonra olayı temizle
      setTimeout(() => {
        setActiveEvent(null)
        setEventNPCs([])
      }, 30000)
      
    }, 120000)
    
    return () => clearInterval(interval)
  }, [playerPos])
  
  return (
    <>
      {eventNPCs.map(npc => (
        <NPC3D key={npc.id} {...npc} />
      ))}
    </>
  )
}
