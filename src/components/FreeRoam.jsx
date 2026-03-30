import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/cannon'
import { Sky, PointerLockControls } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import World3D from './World3D'
import Player3D from './Player3D'
import NPCManager from './NPCManager'
import StoryUI from './StoryUI'

export default function FreeRoam({ onExit }) {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: [0, 5, 10], fov: 75 }}
        gl={{ 
          antialias: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#87CEEB']} />
        
        {/* Işıklandırma */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[100, 100, 50]}
          intensity={1.5}
          castShadow
          shadow-camera-left={-100}
          shadow-camera-right={100}
          shadow-camera-top={100}
          shadow-camera-bottom={-100}
          shadow-mapSize={[4096, 4096]}
        />
        
        {/* Gökyüzü */}
        <Sky
          distance={450000}
          sunPosition={[100, 20, 100]}
          inclination={0.6}
          azimuth={0.25}
        />
        
        {/* Fizik */}
        <Physics gravity={[0, -30, 0]} iterations={20}>
          <World3D />
          <Player3D />
          <NPCManager />
        </Physics>
        
        {/* Post-Processing - BULANIKLIK KALDIRILDI */}
        <EffectComposer>
          <Bloom 
            intensity={0.3} 
            luminanceThreshold={0.95} 
            luminanceSmoothing={0.9}
          />
          <Vignette 
            offset={0.5} 
            darkness={0.3}
          />
        </EffectComposer>
        
        {/* Kamera */}
        <PointerLockControls />
      </Canvas>

      <StoryUI onExit={onExit} />
    </div>
  )
}
