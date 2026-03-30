import React, { useState, useEffect } from 'react'

export default function CinematicScene({ mission, onComplete }) {
  const [currentDialogue, setCurrentDialogue] = useState(0)
  const [isTyping, setIsTyping] = useState(true)
  const [displayedText, setDisplayedText] = useState('')

  const dialogue = mission.dialogue || []
  const current = dialogue[currentDialogue]

  useEffect(() => {
    if (!current) return

    // Typewriter efekti
    setIsTyping(true)
    setDisplayedText('')
    
    let index = 0
    const text = current.text
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.substring(0, index + 1))
        index++
      } else {
        setIsTyping(false)
        clearInterval(interval)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [currentDialogue, current])

  const handleNext = () => {
    if (isTyping) {
      // Yazma animasyonunu atla
      setDisplayedText(current.text)
      setIsTyping(false)
    } else if (currentDialogue < dialogue.length - 1) {
      setCurrentDialogue(currentDialogue + 1)
    } else {
      onComplete()
    }
  }

  const handleSkip = () => {
    onComplete()
  }

  if (!current) {
    onComplete()
    return null
  }

  return (
    <div className="absolute inset-0 bg-black flex items-center justify-center">
      {/* Sinematik arkaplan */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-900/30 via-transparent to-black/50" />
      
      {/* Karakter portresi */}
      <div className="absolute left-20 bottom-40 w-64 h-64 bg-gradient-to-br from-amber-900 to-stone-900 rounded-lg border-4 border-amber-700 flex items-center justify-center">
        <div className="text-6xl">{current.speaker === 'Arthur' ? '🤠' : '👤'}</div>
      </div>

      {/* Diyalog kutusu */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-3/4 max-w-4xl">
        <div className="bg-black/90 border-4 border-amber-700 rounded-lg p-8 backdrop-blur-sm">
          {/* Konuşan kişi */}
          <div className="text-amber-400 font-bold text-2xl mb-4 western-title">
            {current.speaker}
          </div>
          
          {/* Diyalog metni */}
          <div className="text-white text-xl leading-relaxed min-h-[80px]">
            {displayedText}
            {isTyping && <span className="animate-pulse">▌</span>}
          </div>

          {/* Devam butonu */}
          <div className="mt-6 flex justify-between items-center">
            <button
              onClick={handleSkip}
              className="text-gray-400 hover:text-white text-sm pointer-events-auto"
            >
              [ESC] Geç
            </button>
            
            <button
              onClick={handleNext}
              className="bg-amber-700 hover:bg-amber-600 px-8 py-3 rounded text-white font-bold pointer-events-auto transition-all"
            >
              {currentDialogue < dialogue.length - 1 ? 'Devam [Space]' : 'Başla [Space]'}
            </button>
          </div>

          {/* İlerleme */}
          <div className="mt-4 flex gap-2">
            {dialogue.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded ${
                  i <= currentDialogue ? 'bg-amber-500' : 'bg-gray-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bölüm başlığı */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-center">
        <div className="text-amber-400 text-xl mb-2">Red Dead Redemption III</div>
        <div className="text-white text-4xl font-bold western-title">
          {mission.title}
        </div>
      </div>
    </div>
  )
}

// Space tuşu ile devam
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      const button = document.querySelector('button[class*="amber-700"]')
      if (button) button.click()
    }
    if (e.key === 'Escape') {
      const skipButton = document.querySelector('button[class*="gray-400"]')
      if (skipButton) skipButton.click()
    }
  })
}
