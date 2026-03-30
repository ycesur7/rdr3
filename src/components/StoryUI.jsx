import { useState, useEffect, useRef } from 'react'
import useGameStore from '../store/gameStore'
import Crosshair from './Crosshair'

export default function StoryUI({ mission, onExit, missionComplete, objectivesCompleted, enemiesDefeated, totalEnemies, questActive, onManualComplete, timeOfDay }) {
  const { player } = useGameStore()
  const weapon = player.weapons[player.currentWeapon]
  const [recoil, setRecoil] = useState(0)
  const [isAiming, setIsAiming] = useState(false)
  const [damageFlash, setDamageFlash] = useState(0)
  const lastHealth = useRef(player.health)
  
  useEffect(() => {
    if (player.health < lastHealth.current) {
      setDamageFlash(1)
      setTimeout(() => setDamageFlash(0), 300)
    }
    lastHealth.current = player.health
  }, [player.health])

  useEffect(() => {
    const handleMouseDown = (e) => {
      if (e.button === 0) {
        setRecoil(1)
        setTimeout(() => setRecoil(0), 100)
      }
      if (e.button === 2) setIsAiming(true)
    }
    
    const handleMouseUp = (e) => {
      if (e.button === 2) setIsAiming(false)
    }

    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    
    return () => {
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  return (
    <div className="absolute inset-0 pointer-events-none">
      {damageFlash > 0 && (
        <div 
          className="absolute inset-0 bg-red-600 pointer-events-none transition-opacity duration-300"
          style={{ opacity: damageFlash * 0.4 }}
        />
      )}
      
      {player.health < 30 && (
        <div className="absolute inset-0 border-8 border-red-600 animate-pulse pointer-events-none" />
      )}
      
      <Crosshair isAiming={isAiming} recoil={recoil} />
      
      <div className="absolute top-6 left-6 space-y-3">
        <div className="flex items-center gap-3 bg-black/60 px-4 py-2 rounded-lg backdrop-blur-sm">
          <span className="text-red-500 text-2xl">❤️</span>
          <div className="w-48 h-4 bg-gray-800 rounded-full overflow-hidden border-2 border-red-900">
            <div
              className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300"
              style={{ width: `${player.health}%` }}
            />
          </div>
          <span className="text-white font-bold">{Math.floor(player.health)}</span>
        </div>

        <div className="flex items-center gap-3 bg-black/60 px-4 py-2 rounded-lg backdrop-blur-sm">
          <span className="text-yellow-500 text-2xl">⚡</span>
          <div className="w-48 h-4 bg-gray-800 rounded-full overflow-hidden border-2 border-yellow-900">
            <div
              className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 transition-all duration-300"
              style={{ width: `${player.stamina}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 bg-black/60 px-4 py-2 rounded-lg backdrop-blur-sm">
          <span className="text-blue-500 text-2xl">👁️</span>
          <div className="w-48 h-4 bg-gray-800 rounded-full overflow-hidden border-2 border-blue-900">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-300"
              style={{ width: `${player.deadEye}%` }}
            />
          </div>
        </div>
      </div>

      {mission && (
        <div className="absolute top-6 right-6 bg-black/70 px-6 py-4 rounded-lg backdrop-blur-sm border-2 border-amber-700 max-w-md">
          <div className="text-amber-400 font-bold text-lg mb-2">{mission.title}</div>
          
          {mission.type === 'combat' && totalEnemies > 0 && (
            <div className="mb-3 text-red-400 font-bold text-xl">
              🎯 Düşmanlar: {enemiesDefeated}/{totalEnemies}
            </div>
          )}
          
          <div className="space-y-1">
            {mission.objectives.map((obj, i) => {
              const isCompleted = objectivesCompleted.includes(i)
              return (
                <div key={i} className="text-white text-sm flex items-center gap-2">
                  <span className={isCompleted ? 'text-green-400' : 'text-yellow-400'}>
                    {isCompleted ? '✓' : '□'}
                  </span>
                  <span className={isCompleted ? 'line-through opacity-60' : ''}>
                    {obj}
                  </span>
                </div>
              )
            })}
          </div>
          
          {questActive && (mission.type === 'rescue' || mission.type === 'heist' || (mission.type === 'combat' && enemiesDefeated >= totalEnemies)) && (
            <button
              onClick={onManualComplete}
              className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded pointer-events-auto transition-colors"
            >
              [M] Görevi Tamamla
            </button>
          )}
        </div>
      )}

      <div className="absolute bottom-6 right-6 bg-black/70 px-6 py-4 rounded-lg backdrop-blur-sm border-2 border-amber-700">
        <div className="text-amber-400 font-bold mb-2">{weapon.name}</div>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="flex gap-1">
            {[...Array(weapon.maxAmmo)].map((_, i) => (
              <div
                key={i}
                className={`w-2 h-8 rounded ${
                  i < weapon.ammo ? 'bg-yellow-500' : 'bg-gray-700'
                }`}
              />
            ))}
          </div>
          <span className="text-white font-mono text-2xl ml-2">
            {weapon.ammo}/{weapon.totalAmmo}
          </span>
        </div>

        <div className="text-xs text-gray-400 space-y-1">
          <div>Hasar: {weapon.damage}</div>
          <div>Menzil: {weapon.range}m</div>
          <div>İsabet: {(weapon.accuracy * 100).toFixed(0)}%</div>
        </div>
      </div>

      <div className="absolute bottom-6 left-6 space-y-3">
        <div className="bg-black/70 px-6 py-3 rounded-lg backdrop-blur-sm border-2 border-green-700">
          <div className="text-green-400 font-bold text-xl">
            💰 ${player.money}
          </div>
        </div>

        <div className="bg-black/70 px-6 py-3 rounded-lg backdrop-blur-sm border-2 border-blue-700">
          <div className="flex items-center gap-2">
            <span className="text-white">Honor:</span>
            <span className={`font-bold text-lg ${
              player.honor > 30 ? 'text-green-400' :
              player.honor < -30 ? 'text-red-400' : 'text-yellow-400'
            }`}>
              {player.honor > 0 ? '+' : ''}{player.honor}
            </span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/50 px-6 py-2 rounded-lg text-xs text-gray-300 space-x-4">
        <span>WASD - Hareket</span>
        <span>Shift - Koş</span>
        <span>Space - Zıpla</span>
        <span>E - Konuş/Ata Bin</span>
        <span>F - Attan İn</span>
        <span>Alt - Kamera</span>
        <span>I - Envanter</span>
        <span>M - Görevi Bitir</span>
        <span>R - Doldur</span>
        <span>1-4 - Silah</span>
      </div>

      {missionComplete && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <div className="text-center">
            <div className="text-6xl font-bold text-amber-400 mb-4">
              GÖREV TAMAMLANDI
            </div>
            <div className="text-2xl text-white mb-6">
              +${mission?.rewards?.money || 0} | +{mission?.rewards?.honor || 0} Honor
            </div>
          </div>
        </div>
      )}

      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 text-gray-400 text-sm flex items-center gap-4">
        <span>ESC - Menü</span>
        {timeOfDay !== undefined && (
          <span className="text-amber-400 font-bold">
            🕐 {Math.floor(timeOfDay)}:{String(Math.floor((timeOfDay % 1) * 60)).padStart(2, '0')}
          </span>
        )}
      </div>
    </div>
  )
}
