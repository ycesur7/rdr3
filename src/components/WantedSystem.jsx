import { useEffect, useState } from 'react'
import useGameStore from '../store/gameStore'

export default function WantedSystem({ onWantedChange }) {
  const { world, updateWorld } = useGameStore()
  const [showWanted, setShowWanted] = useState(false)
  
  useEffect(() => {
    if (world.wantedLevel > 0) {
      setShowWanted(true)
      const timer = setTimeout(() => setShowWanted(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [world.wantedLevel])
  
  useEffect(() => {
    // Wanted level zamanla azalır
    if (world.wantedLevel > 0) {
      const interval = setInterval(() => {
        updateWorld({ wantedLevel: Math.max(0, world.wantedLevel - 1) })
      }, 30000) // 30 saniyede 1 yıldız düşer
      
      return () => clearInterval(interval)
    }
  }, [world.wantedLevel, updateWorld])
  
  if (!showWanted || world.wantedLevel === 0) return null
  
  return (
    <div className="absolute top-20 right-6 bg-red-900/90 border-4 border-red-600 rounded-lg p-4 animate-pulse">
      <div className="text-white font-bold text-xl mb-2">ARANIYOR</div>
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span 
            key={i}
            className={`text-3xl ${i < world.wantedLevel ? 'text-red-400' : 'text-gray-600'}`}
          >
            ★
          </span>
        ))}
      </div>
    </div>
  )
}
