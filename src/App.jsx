import React, { useState } from 'react'
import MainMenu from './components/MainMenu'
import StoryMode from './components/StoryMode'
import FreeRoam from './components/FreeRoam'

function App() {
  const [gameMode, setGameMode] = useState('menu') // menu, story, freeroam

  return (
    <div className="w-screen h-screen bg-black">
      {gameMode === 'menu' && (
        <MainMenu 
          onStoryMode={() => setGameMode('story')}
          onFreeRoam={() => setGameMode('freeroam')}
        />
      )}
      {gameMode === 'story' && (
        <StoryMode onExit={() => setGameMode('menu')} />
      )}
      {gameMode === 'freeroam' && (
        <FreeRoam onExit={() => setGameMode('menu')} />
      )}
    </div>
  )
}

export default App
