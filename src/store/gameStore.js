import { create } from 'zustand'

const useGameStore = create((set) => ({
  // Oyuncu durumu
  player: {
    name: 'Arthur Morgan',
    health: 100,
    maxHealth: 100,
    stamina: 100,
    maxStamina: 100,
    deadEye: 100,
    maxDeadEye: 100,
    honor: 0,
    money: 50,
    level: 1,
    xp: 0,
    position: { x: 0, y: 0, z: 0 },
    
    // Envanter
    weapons: {
      revolver: {
        name: 'Cattleman Revolver',
        ammo: 6,
        maxAmmo: 6,
        totalAmmo: 60,
        damage: 40,
        fireRate: 0.5,
        accuracy: 0.85,
        range: 50
      },
      repeater: {
        name: 'Lancaster Repeater',
        ammo: 14,
        maxAmmo: 14,
        totalAmmo: 140,
        damage: 35,
        fireRate: 0.3,
        accuracy: 0.9,
        range: 100
      },
      shotgun: {
        name: 'Pump Shotgun',
        ammo: 5,
        maxAmmo: 5,
        totalAmmo: 50,
        damage: 80,
        fireRate: 0.8,
        accuracy: 0.6,
        range: 20
      },
      rifle: {
        name: 'Springfield Rifle',
        ammo: 1,
        maxAmmo: 1,
        totalAmmo: 40,
        damage: 100,
        fireRate: 1.5,
        accuracy: 0.98,
        range: 200
      }
    },
    
    currentWeapon: 'revolver',
    
    items: {
      health_tonic: 3,
      stamina_tonic: 3,
      snake_oil: 1,
      cigarettes: 20
    },
    
    horse: {
      name: 'Buell',
      breed: 'American Standardbred',
      health: 100,
      stamina: 100,
      speed: 7,
      acceleration: 5,
      handling: 6,
      bonding: 1
    }
  },

  // Hikaye ilerlemesi
  story: {
    currentChapter: 1,
    currentMission: 0,
    completedMissions: [],
    choices: {},
    reputation: {
      valentine: 0,
      blackwater: 0,
      rhodes: 0
    }
  },

  // Dünya durumu
  world: {
    timeOfDay: 12, // 0-24 saat
    weather: 'clear',
    temperature: 25,
    wantedLevel: 0
  },

  // Actions
  updatePlayer: (updates) => set((state) => ({
    player: { ...state.player, ...updates }
  })),

  updateStory: (updates) => set((state) => ({
    story: { ...state.story, ...updates }
  })),

  updateWorld: (updates) => set((state) => ({
    world: { ...state.world, ...updates }
  })),

  // Silah değiştir
  switchWeapon: (weaponType) => set((state) => ({
    player: { ...state.player, currentWeapon: weaponType }
  })),

  // Ateş et
  fireWeapon: () => set((state) => {
    const weapon = state.player.weapons[state.player.currentWeapon]
    if (weapon.ammo > 0) {
      return {
        player: {
          ...state.player,
          weapons: {
            ...state.player.weapons,
            [state.player.currentWeapon]: {
              ...weapon,
              ammo: weapon.ammo - 1
            }
          }
        }
      }
    }
    return state
  }),

  // Şarjör doldur
  reloadWeapon: () => set((state) => {
    const weaponType = state.player.currentWeapon
    const weapon = state.player.weapons[weaponType]
    const needed = weapon.maxAmmo - weapon.ammo
    const available = Math.min(needed, weapon.totalAmmo)
    
    return {
      player: {
        ...state.player,
        weapons: {
          ...state.player.weapons,
          [weaponType]: {
            ...weapon,
            ammo: weapon.ammo + available,
            totalAmmo: weapon.totalAmmo - available
          }
        }
      }
    }
  }),

  // Hasar al
  takeDamage: (amount) => set((state) => ({
    player: {
      ...state.player,
      health: Math.max(0, state.player.health - amount)
    }
  })),

  // İyileş
  heal: (amount) => set((state) => ({
    player: {
      ...state.player,
      health: Math.min(state.player.maxHealth, state.player.health + amount)
    }
  }))
}))

export default useGameStore
