import { useState, useEffect } from 'react'
import audioSystem from '../systems/AudioSystem'

export default function DialogueSystem({ npc, onClose, onQuestAccept }) {
  const [currentDialogue, setCurrentDialogue] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(true)

  const dialogues = {
    'Şerif Morgan': {
      greeting: 'Hoş geldin yabancı. Ben Şerif Morgan. Kasabamızda haydut sorunu var.',
      quest: 'Kasaba dışında O\'Driscoll çetesinin kampı var. Onları temizlersen 100$ veririm.',
      accept: 'Harika! Kampları kuzeydoğuda, ağaçların arasında. Dikkatli ol!',
      reject: 'Anlıyorum. Ama yardıma ihtiyacımız var.'
    },
    'Yardımcı Davis': {
      greeting: 'Selam! Şerifin yardımcısıyım. Kasabayı korumaya çalışıyoruz.',
      quest: 'Haydutlar gece kasabaya saldırıyor. Devriye gezmeye yardım eder misin?',
      accept: 'Süper! Gece buluşalım.',
      reject: 'Tamam, başka birini bulurum.'
    },
    'Barmen Joe': {
      greeting: 'Merhaba dostum! Bir viski ister misin? İlk içki benden.',
      quest: 'Saloon\'da bazı haydutlar sorun çıkarıyor. Onları dışarı atarsan minnettar olurum.',
      accept: 'Teşekkürler! İşte viskinin.',
      reject: 'Sorun değil. Yine de viski içebilirsin.'
    },
    'Mary Linton': {
      greeting: 'Merhaba... Sen yeni gelmiş olmalısın. Ben Mary, kasaba öğretmeniyim.',
      quest: 'Okulun çatısı bozuk. Tamir için 50$ lazım ama param yok. Yardım eder misin?',
      accept: 'Çok teşekkür ederim! Çocuklar çok mutlu olacak.',
      reject: 'Anlıyorum... Belki başka zaman.'
    },
    'Banker Smith': {
      greeting: 'Hoş geldiniz! Ben Valentine Bankası müdürüyüm.',
      quest: 'Banka kasasını güçlendirmem gerekiyor. 200$ karşılığında koruma hizmeti verir misin?',
      accept: 'Mükemmel! Sana güveniyorum.',
      reject: 'Peki... Başka birini bulurum.'
    },
    'John Marston': {
      greeting: 'Selam! Ben John. Çiftlikte çalışıyorum.',
      quest: 'Kurtlar koyunlarımı öldürüyor. Onları kovmama yardım eder misin?',
      accept: 'Harika! Çiftlik batıda, tepenin arkasında.',
      reject: 'Tamam... Kendim hallederim.'
    },
    'Dutch van der Linde': {
      greeting: 'Ah, yeni bir yüz! Ben Dutch van der Linde. Bir planım var...',
      quest: 'Tahiti\'ye gitmek için paraya ihtiyacım var. Bir tren soymaya ne dersin?',
      accept: 'İşte benim adamım! Sadece bir plan daha...',
      reject: 'İnancın yok mu? Peki.'
    },
    'Sadie Adler': {
      greeting: 'Merhaba. Ben Sadie. Kocamı O\'Driscoll\'lar öldürdü.',
      quest: 'İntikam almak istiyorum. Benimle gelir misin?',
      accept: 'Teşekkürler. Onlara acı çektireceğiz.',
      reject: 'Anlıyorum. Yalnız giderim.'
    },
    'Charles Smith': {
      greeting: 'Selam. Ben Charles. Avcılık ve izcilikle ilgileniyorum.',
      quest: 'Kasaba için et avlamam lazım. Yardım eder misin?',
      accept: 'Harika! Geyikler kuzeyde, ormanda.',
      reject: 'Sorun değil. Yalnız giderim.'
    },
    'Hosea Matthews': {
      greeting: 'Ah, genç adam! Ben Hosea. Yaşlı bir dolandırıcıyım.',
      quest: 'Kasabadaki zengin bir adamı dolandırmak istiyorum. İlgilenir misin?',
      accept: 'Mükemmel! Planı anlatayım...',
      reject: 'Anlıyorum. Gençler artık macera istemiyor.'
    },
    'Micah Bell': {
      greeting: 'Ne bakıyorsun? Ben Micah. Sorun mu var?',
      quest: 'Bir çete kampını basmak istiyorum. Cesaretin var mı?',
      accept: 'İşte gerçek bir kovboy! Hadi gidelim.',
      reject: 'Korkak! Zaten beklemiyordum.'
    }
  }

  const npcDialogue = dialogues[npc] || {
    greeting: 'Merhaba yabancı!',
    quest: 'Şu an bir işim yok.',
    accept: 'Teşekkürler!',
    reject: 'Peki.'
  }

  const texts = [
    npcDialogue.greeting,
    npcDialogue.quest
  ]

  useEffect(() => {
    const text = texts[currentDialogue]
    let index = 0
    setDisplayedText('')
    setIsTyping(true)

    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1))
        // Her 3 karakterde bir ses çal
        if (index % 3 === 0) {
          audioSystem.playNPCTalk()
        }
        index++
      } else {
        setIsTyping(false)
        clearInterval(interval)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [currentDialogue])

  const handleNext = () => {
    if (isTyping) {
      setDisplayedText(texts[currentDialogue])
      setIsTyping(false)
    } else if (currentDialogue < texts.length - 1) {
      setCurrentDialogue(currentDialogue + 1)
    }
  }

  const handleAccept = () => {
    if (onQuestAccept) {
      onQuestAccept(npc)
    }
    onClose()
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/80 pointer-events-auto z-50">
      <div className="bg-gradient-to-br from-amber-900 to-amber-950 border-4 border-amber-600 rounded-lg p-8 max-w-2xl w-full mx-8 shadow-2xl">
        {/* NPC İsmi */}
        <div className="text-center mb-6">
          <div className="text-3xl font-bold text-amber-300 mb-2">{npc}</div>
          <div className="h-1 w-32 bg-amber-600 mx-auto rounded"></div>
        </div>

        {/* Diyalog Metni */}
        <div className="bg-black/40 p-6 rounded-lg mb-6 min-h-32 border-2 border-amber-700">
          <p className="text-white text-lg leading-relaxed">
            {displayedText}
            {isTyping && <span className="animate-pulse">▌</span>}
          </p>
        </div>

        {/* Butonlar */}
        <div className="flex gap-4 justify-center">
          {currentDialogue === texts.length - 1 && !isTyping ? (
            <>
              <button
                onClick={handleAccept}
                className="px-8 py-3 bg-green-700 hover:bg-green-600 text-white font-bold rounded-lg border-2 border-green-500 transition-all transform hover:scale-105"
              >
                ✓ Kabul Et
              </button>
              <button
                onClick={onClose}
                className="px-8 py-3 bg-red-700 hover:bg-red-600 text-white font-bold rounded-lg border-2 border-red-500 transition-all transform hover:scale-105"
              >
                ✗ Reddet
              </button>
            </>
          ) : (
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-lg border-2 border-amber-500 transition-all transform hover:scale-105"
            >
              {isTyping ? '⏩ Geç' : '→ Devam'}
            </button>
          )}
        </div>

        {/* Kapatma ipucu */}
        <div className="text-center mt-4 text-amber-400 text-sm">
          ESC - Kapat
        </div>
      </div>
    </div>
  )
}
