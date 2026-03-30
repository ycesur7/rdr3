import { useState } from 'react'
import useGameStore from '../store/gameStore'

export default function ShopSystem({ onClose }) {
  const { player, updatePlayer } = useGameStore()
  const [selectedTab, setSelectedTab] = useState('weapons')
  
  const items = {
    weapons: [
      { id: 'revolver_upgrade', name: 'Cattleman Revolver Yükseltme', price: 150, type: 'upgrade' },
      { id: 'repeater_upgrade', name: 'Lancaster Repeater Yükseltme', price: 200, type: 'upgrade' },
      { id: 'shotgun_upgrade', name: 'Pump Shotgun Yükseltme', price: 180, type: 'upgrade' },
      { id: 'rifle_upgrade', name: 'Springfield Rifle Yükseltme', price: 250, type: 'upgrade' },
    ],
    ammo: [
      { id: 'revolver_ammo', name: 'Revolver Mermisi (50)', price: 20, ammo: 50, weapon: 'revolver' },
      { id: 'repeater_ammo', name: 'Repeater Mermisi (50)', price: 25, ammo: 50, weapon: 'repeater' },
      { id: 'shotgun_ammo', name: 'Shotgun Mermisi (25)', price: 30, ammo: 25, weapon: 'shotgun' },
      { id: 'rifle_ammo', name: 'Rifle Mermisi (20)', price: 35, ammo: 20, weapon: 'rifle' },
    ],
    items: [
      { id: 'health_tonic', name: 'Sağlık İksiri', price: 15, effect: 'health', amount: 50 },
      { id: 'stamina_tonic', name: 'Dayanıklılık İksiri', price: 12, effect: 'stamina', amount: 50 },
      { id: 'snake_oil', name: 'Yılan Yağı', price: 25, effect: 'deadEye', amount: 50 },
      { id: 'cigarettes', name: 'Sigara Paketi', price: 5, effect: 'deadEye', amount: 10 },
    ]
  }
  
  const handleBuy = (item) => {
    if (player.money < item.price) {
      alert('Yeterli paran yok!')
      return
    }
    
    if (item.type === 'upgrade') {
      alert('Silah yükseltildi!')
      updatePlayer({ money: player.money - item.price })
    } else if (item.ammo) {
      const weapon = player.weapons[item.weapon]
      updatePlayer({
        money: player.money - item.price,
        weapons: {
          ...player.weapons,
          [item.weapon]: {
            ...weapon,
            totalAmmo: weapon.totalAmmo + item.ammo
          }
        }
      })
    } else if (item.effect) {
      const currentItems = player.items[item.id] || 0
      updatePlayer({
        money: player.money - item.price,
        items: {
          ...player.items,
          [item.id]: currentItems + 1
        }
      })
    }
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/80 pointer-events-auto z-50">
      <div className="bg-gradient-to-br from-amber-900 to-amber-950 border-4 border-amber-600 rounded-lg p-8 max-w-4xl w-full mx-8 shadow-2xl">
        <div className="text-center mb-6">
          <div className="text-4xl font-bold text-amber-300 mb-2">🏪 GENEL MAĞAZA</div>
          <div className="text-xl text-green-400">Para: ${player.money}</div>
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
            onClick={() => setSelectedTab('ammo')}
            className={`px-6 py-2 rounded-lg font-bold transition-all ${
              selectedTab === 'ammo' 
                ? 'bg-amber-600 text-white' 
                : 'bg-amber-900 text-amber-400 hover:bg-amber-800'
            }`}
          >
            Mühimmat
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
        </div>

        {/* Ürün Listesi */}
        <div className="bg-black/40 p-6 rounded-lg mb-6 max-h-96 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            {items[selectedTab].map(item => (
              <div
                key={item.id}
                className="bg-amber-950/50 border-2 border-amber-700 rounded-lg p-4 hover:border-amber-500 transition-all"
              >
                <div className="text-white font-bold mb-2">{item.name}</div>
                <div className="text-green-400 text-xl mb-3">${item.price}</div>
                <button
                  onClick={() => handleBuy(item)}
                  className="w-full px-4 py-2 bg-green-700 hover:bg-green-600 text-white font-bold rounded transition-all"
                >
                  Satın Al
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Kapat */}
        <button
          onClick={onClose}
          className="w-full px-8 py-3 bg-red-700 hover:bg-red-600 text-white font-bold rounded-lg border-2 border-red-500 transition-all"
        >
          Kapat
        </button>
      </div>
    </div>
  )
}
