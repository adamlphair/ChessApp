import { useState } from 'react'
import { ChessGame } from './ChessGame'
import { ChessBoard } from './ChessBoard'
import './App.css'

export default function App() {
  const [game] = useState(() => new ChessGame())
  const [, setUpdateTrigger] = useState({})

  const handleGameChange = () => {
    setUpdateTrigger({})
  }

  const handleReset = () => {
    game.reset()
    handleGameChange()
  }

  return (
    <div className="app">
      <div className="container">
        <h1>♟ Chess</h1>
        <div className="info-bar">
          <div className="current-player">
            Current Player: <strong>{game.currentPlayer.toUpperCase()}</strong>
          </div>
          <button className="reset-btn" onClick={handleReset}>
            New Game
          </button>
        </div>
        <ChessBoard game={game} onGameChange={handleGameChange} />
        <div className="instructions">
          <p>Click a piece to select it, then click a highlighted square to move.</p>
        </div>
      </div>
    </div>
  )
}
