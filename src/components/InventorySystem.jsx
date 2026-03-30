import { useState } from 'react'
import useGameStore from '../store/gameStore'

export default function InventorySystem({ onClose }) {
  const { player, updatePlayer, heal } = useGameStore()
  const [selectedTab, setSelectedTab] = useState('weapons')
  
  const useItem = (itemId) => {
    const item = player.items[itemId]
    if (!item || item <= 0) return
    
    switch(itemId) {
      case 'health_tonic':
        heal(50)
        updatePlayer({
          items: { ...player.items, health_tonic: item - 1 }
        })
        break
      case 'stamina_tonic':
        updatePlayer({
          stamina: Math.min(100, player.stamina + 50),
          items: { ...player.items, stamina_tonic: item - 1 }
        })
        break
      case 'snake_oil':
        updatePlayer({
          deadEye: Math.min(100, player.deadEye + 50),
          items: { ...player.items, snake_oil: item - 1 }
        })
        break
    }
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/80 pointer-events-auto z-50">
      <div className="bg-gradient-to-br from-amber-900 to-amber-950 border-4 border-amber-600 rounded-lg p-8 max-w-5xl w-full mx-8 shadow-2xl">
        <div className="text-center mb-6">
          <div className="text-4xl font-bold text-amber-300 mb-2">🎒 ENVANTER</div>
          <div className="text-xl text-white">{player.name}</div>
        </div>

        {/* Sekmeler */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setSelectedTab('weapons')}
            className={`px-6 py-2 rounded-lg font-bold transition-all ${
              selectedTab === 'weapons' 
                ? 'bg-amber-600 text-white' 
                : 'bg-amber-900 text-amber-400 hover:bg-amber-800'
            }`}
          >
            Silahlar
          </button>
          <button
            onClick={() => setSelectedTab('items')}
            className={`px-6 py-2 rounded-lg font-bold transition-all ${
              selectedTab === 'items' 
                ? 'bg-amber-600 text-white' 
                : 'bg-amber-900 text-amber-400 hover:bg-amber-800'
            }`}
          >
            Eşyalar
          </button>
          <button
            onClick={() => setSelectedTab('horse')}
            className={`px-6 py-2 rounded-lg font-bold transition-all ${
              selectedTab === 'horse' 
                ? 'bg-amber-600 text-white' 
                : 'bg-amber-900 text-amber-400 hover:bg-amber-800'
            }`}
          >
            At
          </button>
        </div>

        {/* İçerik */}
        <div className="bg-black/40 p-6 rounded-lg mb-6 max-h-96 overflow-y-auto">
          {selectedTab === 'weapons' && (
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(player.weapons).map(([key, weapon]) => (
                <div
                  key={key}
                  className={`bg-amber-950/50 border-2 rounded-lg p-4 ${
                    player.currentWeapon === key 
                      ? 'border-green-500' 
                      : 'border-amber-700'
                  }`}
                >
                  <div className="text-white font-bold text-lg mb-2">{weapon.name}</div>
                  <div className="text-gray-300 text-sm space-y-1">
                    <div>Mermi: {weapon.ammo}/{weapon.totalAmmo}</div>
                    <div>Hasar: {weapon.damage}</div>
                    <div>Menzil: {weapon.range}m</div>
                    <div>İsabet: {(weapon.accuracy * 100).toFixed(0)}%</div>
                  </div>
                  {player.currentWeapon === key && (
                    <div className="mt-2 text-green-400 font-bold">✓ Kuşanılmış</div>
                  )}
                </div>
              ))}
            </div>
          )}
          
          {selectedTab === 'items' && (
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-amber-950/50 border-2 border-amber-700 rounded-lg p-4">
                <div className="text-white font-bold mb-2">Sağlık İksiri</div>
                <div className="text-green-400 text-2xl mb-2">{player.items.health_tonic || 0}x</div>
                <button
                  onClick={() => useItem('health_tonic')}
                  className="w-full px-4 py-2 bg-green-700 hover:bg-green-600 text-white font-bold rounded transition-all"
                  disabled={!player.items.health_tonic}
                >
                  Kullan (+50 HP)
                </button>
              </div>
              
              <div className="bg-amber-950/50 border-2 border-amber-700 rounded-lg p-4">
                <div className="text-white font-bold mb-2">Dayanıklılık İksiri</div>
                <div className="text-yellow-400 text-2xl mb-2">{player.items.stamina_tonic || 0}x</div>
                <button
                  onClick={() => useItem('stamina_tonic')}
                  className="w-full px-4 py-2 bg-yellow-700 hover:bg-yellow-600 text-white font-bold rounded transition-all"
                  disabled={!player.items.stamina_tonic}
                >
                  Kullan (+50 Stamina)
                </button>
              </div>
              
              <div className="bg-amber-950/50 border-2 border-amber-700 rounded-lg p-4">
                <div className="text-white font-bold mb-2">Yılan Yağı</div>
                <div className="text-blue-400 text-2xl mb-2">{player.items.snake_oil || 0}x</div>
                <button
                  onClick={() => useItem('snake_oil')}
                  className="w-full px-4 py-2 bg-blue-700 hover:bg-blue-600 text-white font-bold rounded transition-all"
                  disabled={!player.items.snake_oil}
                >
                  Kullan (+50 Dead Eye)
                </button>
              </div>
            </div>
          )}
          
          {selectedTab === 'horse' && (
            <div className="bg-amber-950/50 border-2 border-amber-700 rounded-lg p-6">
              <div className="text-white font-bold text-2xl mb-4">{player.horse.name}</div>
              <div className="text-gray-300 space-y-2">
                <div>Cins: {player.horse.breed}</div>
                <div>Sağlık: {player.horse.health}/100</div>
                <div>Dayanıklılık: {player.horse.stamina}/100</div>
                <div>Hız: {player.horse.speed}/10</div>
                <div>İvme: {player.horse.acceleration}/10</div>
                <div>Kontrol: {player.horse.handling}/10</div>
                <div>Bağ Seviyesi: {player.horse.bonding}/4</div>
              </div>
              
              <div className="mt-6 p-4 bg-black/40 rounded-lg">
                <div className="text-amber-400 font-bold mb-2">At Yetenekleri</div>
                <div className="text-sm text-gray-300">
                  {player.horse.bonding >= 2 && <div>✓ Islık çalarak çağırabilirsin</div>}
                  {player.horse.bonding >= 3 && <div>✓ Koşarken ateş edebilirsin</div>}
                  {player.horse.bonding >= 4 && <div>✓ Maksimum hız ve kontrol</div>}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Kapat */}
        <button
          onClick={onClose}
          className="w-full px-8 py-3 bg-red-700 hover:bg-red-600 text-white font-bold rounded-lg border-2 border-red-500 transition-all"
        >
          [I] Kapat
        </button>
      </div>
    </div>
  )
}
