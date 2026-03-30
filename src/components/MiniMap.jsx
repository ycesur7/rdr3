import { useEffect, useState } from 'react'

export default function MiniMap({ playerPos, npcs, enemies, objectives }) {
  const [rotation, setRotation] = useState(0)
  
  const scale = 2 // 1 birim = 2 piksel
  const mapSize = 150
  const center = mapSize / 2

  return (
    <div className="absolute top-6 right-6 pointer-events-none">
      <div 
        className="relative bg-black/70 border-4 border-amber-700 rounded-lg overflow-hidden backdrop-blur-sm"
        style={{ width: mapSize, height: mapSize }}
      >
        {/* Izgara */}
        <svg className="absolute inset-0 opacity-20">
          {[...Array(10)].map((_, i) => (
            <g key={i}>
              <line 
                x1={i * 15} y1={0} 
                x2={i * 15} y2={mapSize} 
                stroke="#888" 
                strokeWidth="0.5"
              />
              <line 
                x1={0} y1={i * 15} 
                x2={mapSize} y2={i * 15} 
                stroke="#888" 
                strokeWidth="0.5"
              />
            </g>
          ))}
        </svg>

        {/* NPC'ler - Yeşil */}
        {npcs?.map((npc, i) => {
          const x = center + (npc.position[0] - playerPos[0]) * scale
          const y = center + (npc.position[2] - playerPos[2]) * scale
          
          if (Math.abs(x - center) > mapSize/2 || Math.abs(y - center) > mapSize/2) return null
          
          return (
            <div
              key={i}
              className="absolute w-2 h-2 bg-green-400 rounded-full"
              style={{
                left: x - 1,
                top: y - 1
              }}
            />
          )
        })}

        {/* Düşmanlar - Kırmızı */}
        {enemies?.map((enemy, i) => {
          const x = center + (enemy.position[0] - playerPos[0]) * scale
          const y = center + (enemy.position[2] - playerPos[2]) * scale
          
          if (Math.abs(x - center) > mapSize/2 || Math.abs(y - center) > mapSize/2) return null
          
          return (
            <div
              key={i}
              className="absolute w-3 h-3 bg-red-500 rounded-full animate-pulse"
              style={{
                left: x - 1.5,
                top: y - 1.5
              }}
            />
          )
        })}

        {/* Hedefler - Sarı */}
        {objectives?.map((obj, i) => {
          const x = center + (obj.position[0] - playerPos[0]) * scale
          const y = center + (obj.position[2] - playerPos[2]) * scale
          
          if (Math.abs(x - center) > mapSize/2 || Math.abs(y - center) > mapSize/2) return null
          
          return (
            <div
              key={i}
              className="absolute w-4 h-4 border-2 border-yellow-400 rounded-full animate-pulse"
              style={{
                left: x - 2,
                top: y - 2
              }}
            />
          )
        })}

        {/* Oyuncu - Mavi Ok */}
        <div
          className="absolute w-3 h-3 bg-blue-500 rounded-full"
          style={{
            left: center - 1.5,
            top: center - 1.5,
            boxShadow: '0 0 10px #3b82f6'
          }}
        >
          <div 
            className="absolute w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-blue-500"
            style={{
              left: -1,
              top: -8,
              transform: `rotate(${rotation}deg)`,
              transformOrigin: '4px 8px'
            }}
          />
        </div>

        {/* Pusula */}
        <div className="absolute top-2 left-2 text-white text-xs font-bold">
          <div className="text-red-400">K</div>
        </div>
      </div>
    </div>
  )
}
