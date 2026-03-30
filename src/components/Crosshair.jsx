import React from 'react'

export default function Crosshair({ isAiming, recoil }) {
  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      {/* Nişangah */}
      <div className="relative">
        {/* Merkez nokta */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-2 h-2 bg-white rounded-full opacity-80" />
        </div>
        
        {/* Çizgiler */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all"
          style={{
            transform: `translate(-50%, -50%) scale(${isAiming ? 0.7 : 1}) rotate(${recoil * 10}deg)`
          }}
        >
          {/* Üst */}
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-0.5 h-6 bg-white opacity-70" />
          {/* Alt */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-0.5 h-6 bg-white opacity-70" />
          {/* Sol */}
          <div className="absolute top-1/2 -left-8 transform -translate-y-1/2 w-6 h-0.5 bg-white opacity-70" />
          {/* Sağ */}
          <div className="absolute top-1/2 left-2 transform -translate-y-1/2 w-6 h-0.5 bg-white opacity-70" />
        </div>
        
        {/* Nişan alırken daire */}
        {isAiming && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-16 h-16 border-2 border-red-500 rounded-full animate-pulse" />
          </div>
        )}
      </div>
      
      {/* Ateş göstergesi */}
      {recoil > 0 && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="text-6xl text-yellow-400 animate-ping">💥</div>
        </div>
      )}
    </div>
  )
}
