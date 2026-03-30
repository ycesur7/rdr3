// Basit ses sistemi (Web Audio API)
class AudioSystem {
  constructor() {
    this.context = new (window.AudioContext || window.webkitAudioContext)()
    this.masterVolume = 0.5
  }

  // Silah sesi (prosedürel)
  playGunshot(type = 'revolver') {
    const oscillator = this.context.createOscillator()
    const gainNode = this.context.createGain()
    const filter = this.context.createBiquadFilter()

    oscillator.connect(filter)
    filter.connect(gainNode)
    gainNode.connect(this.context.destination)

    // Ses özellikleri (silah türüne göre)
    const sounds = {
      revolver: { freq: 150, duration: 0.15 },
      repeater: { freq: 180, duration: 0.12 },
      shotgun: { freq: 80, duration: 0.25 },
      rifle: { freq: 200, duration: 0.18 }
    }

    const sound = sounds[type] || sounds.revolver

    oscillator.type = 'sawtooth'
    oscillator.frequency.setValueAtTime(sound.freq, this.context.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(
      50,
      this.context.currentTime + sound.duration
    )

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(2000, this.context.currentTime)

    gainNode.gain.setValueAtTime(this.masterVolume * 0.8, this.context.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      this.context.currentTime + sound.duration
    )

    oscillator.start(this.context.currentTime)
    oscillator.stop(this.context.currentTime + sound.duration)
  }

  // Ayak sesi
  playFootstep() {
    const oscillator = this.context.createOscillator()
    const gainNode = this.context.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.context.destination)

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(80, this.context.currentTime)

    gainNode.gain.setValueAtTime(this.masterVolume * 0.2, this.context.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.1)

    oscillator.start(this.context.currentTime)
    oscillator.stop(this.context.currentTime + 0.1)
  }

  // At sesi
  playHorseGallop() {
    const oscillator = this.context.createOscillator()
    const gainNode = this.context.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.context.destination)

    oscillator.type = 'square'
    oscillator.frequency.setValueAtTime(120, this.context.currentTime)

    gainNode.gain.setValueAtTime(this.masterVolume * 0.3, this.context.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.15)

    oscillator.start(this.context.currentTime)
    oscillator.stop(this.context.currentTime + 0.15)
  }

  // Şarjör doldurma sesi
  playReload() {
    // Klik sesi
    const oscillator = this.context.createOscillator()
    const gainNode = this.context.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.context.destination)

    oscillator.type = 'square'
    oscillator.frequency.setValueAtTime(400, this.context.currentTime)

    gainNode.gain.setValueAtTime(this.masterVolume * 0.3, this.context.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.05)

    oscillator.start(this.context.currentTime)
    oscillator.stop(this.context.currentTime + 0.05)
  }

  // Hasar sesi
  playHitSound() {
    const oscillator = this.context.createOscillator()
    const gainNode = this.context.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.context.destination)

    oscillator.type = 'sawtooth'
    oscillator.frequency.setValueAtTime(300, this.context.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(100, this.context.currentTime + 0.2)

    gainNode.gain.setValueAtTime(this.masterVolume * 0.5, this.context.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.2)

    oscillator.start(this.context.currentTime)
    oscillator.stop(this.context.currentTime + 0.2)
  }

  // NPC konuşma sesi
  playNPCTalk() {
    const oscillator = this.context.createOscillator()
    const gainNode = this.context.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.context.destination)

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(200 + Math.random() * 100, this.context.currentTime)

    gainNode.gain.setValueAtTime(this.masterVolume * 0.15, this.context.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.1)

    oscillator.start(this.context.currentTime)
    oscillator.stop(this.context.currentTime + 0.1)
  }

  // At kişnemesi
  playHorseNeigh() {
    const oscillator = this.context.createOscillator()
    const gainNode = this.context.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.context.destination)

    oscillator.type = 'sawtooth'
    oscillator.frequency.setValueAtTime(400, this.context.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(200, this.context.currentTime + 0.5)

    gainNode.gain.setValueAtTime(this.masterVolume * 0.4, this.context.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.5)

    oscillator.start(this.context.currentTime)
    oscillator.stop(this.context.currentTime + 0.5)
  }

  // Kapı açma sesi
  playDoorOpen() {
    const oscillator = this.context.createOscillator()
    const gainNode = this.context.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.context.destination)

    oscillator.type = 'square'
    oscillator.frequency.setValueAtTime(150, this.context.currentTime)
    oscillator.frequency.linearRampToValueAtTime(100, this.context.currentTime + 0.3)

    gainNode.gain.setValueAtTime(this.masterVolume * 0.2, this.context.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.3)

    oscillator.start(this.context.currentTime)
    oscillator.stop(this.context.currentTime + 0.3)
  }

}

// Singleton
const audioSystem = new AudioSystem()
export default audioSystem
