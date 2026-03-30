import React, { useState } from 'react'

export default function MainMenu({ onStoryMode, onFreeRoam }) {
  const [showIntro, setShowIntro] = useState(false)

  return (
    <div className="w-full h-full relative overflow-hidden">
      {/* Animasyonlu arkaplan */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-600 via-red-900 to-black opacity-80" />
        <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-30 animate-pulse" />
      </div>

      {/* Ana içerik */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        {/* Logo */}
        <div className="text-center mb-16">
          <h1 className="text-9xl font-bold text-amber-100 mb-4 western-title tracking-widest drop-shadow-2xl">
            RED DEAD
          </h1>
          <h2 className="text-8xl font-bold text-red-700 mb-6 western-title tracking-widest drop-shadow-2xl">
            REDEMPTION
          </h2>
          <div className="text-6xl font-bold text-amber-400 western-title">
            III
          </div>
          <p className="text-2xl text-amber-200 mt-8 italic">
            "The Last Frontier"
          </p>
        </div>

        {/* Menü butonları */}
        <div className="space-y-5 w-[500px]">
          <button
            onClick={() => {
              setShowIntro(true)
              setTimeout(() => onStoryMode(), 2000)
            }}
            className="w-full px-12 py-6 bg-gradient-to-r from-red-900 to-red-800 hover:from-red-800 hover:to-red-700 rounded-lg text-white text-3xl font-bold western-title transition-all transform hover:scale-105 border-4 border-amber-700 shadow-2xl"
          >
            📖 HİKAYE MODU
          </button>

          <button
            onClick={onFreeRoam}
            className="w-full px-12 py-5 bg-gradient-to-r from-amber-900 to-amber-800 hover:from-amber-800 hover:to-amber-700 rounded-lg text-white text-2xl font-bold western-title transition-all border-3 border-amber-600 shadow-xl"
          >
            🌍 AÇIK DÜNYA
          </button>

          <button
            className="w-full px-12 py-4 bg-stone-900 hover:bg-stone-800 rounded-lg text-amber-100 text-xl western-title transition-all border-2 border-stone-700"
          >
            💾 KAYIT YÜKLE
          </button>

          <button
            className="w-full px-12 py-4 bg-stone-900 hover:bg-stone-800 rounded-lg text-amber-100 text-xl western-title transition-all border-2 border-stone-700"
          >
            ⚙️ AYARLAR
          </button>
        </div>

        {/* Alt bilgi */}
        <div className="absolute bottom-8 text-center text-amber-700 text-sm">
          <p>© 2026 Rockstar Games (Fan-Made Recreation)</p>
          <p className="mt-2">Three.js + React + Cannon.js</p>
          <p className="mt-1 text-xs">Press any key to continue</p>
        </div>
      </div>

      {/* Intro animasyonu */}
      {showIntro && (
        <div className="absolute inset-0 bg-black z-50 flex items-center justify-center">
          <div className="text-center animate-pulse">
            <div className="text-6xl text-amber-400 western-title mb-4">
              Bölüm I
            </div>
            <div className="text-3xl text-white">
              Yeni Başlangıç
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
