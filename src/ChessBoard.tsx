import { useCallback } from 'react'
import { ChessGame, PieceType } from './ChessGame'
import './ChessBoard.css'

interface ChessBoardProps {
  game: ChessGame
  onGameChange: () => void
}

const PIECE_SYMBOLS: Record<Exclude<PieceType, null>, Record<string, string>> = {
  P: { white: '♙', black: '♟' },
  N: { white: '♘', black: '♞' },
  B: { white: '♗', black: '♝' },
  R: { white: '♖', black: '♜' },
  Q: { white: '♕', black: '♛' },
  K: { white: '♔', black: '♚' },
}

export function ChessBoard({ game, onGameChange }: ChessBoardProps) {
  const handleSquareClick = useCallback((row: number, col: number) => {
    const pos = { row, col }

    if (
      game.selectedPos &&
      pos.row === game.selectedPos.row &&
      pos.col === game.selectedPos.col
    ) {
      game.selectedPos = null
      game.validMoves = []
    } else if (game.validMoves.some(m => m.row === row && m.col === col)) {
      game.movePiece(pos)
    } else {
      game.selectPiece(pos)
    }

    onGameChange()
  }, [game, onGameChange])

  const isWhiteSquare = (r: number, c: number) => (r + c) % 2 === 0

  return (
    <div className="chess-board">
      {game.board.map((row, r) =>
        row.map((piece, c) => {
          const isSelected = game.selectedPos?.row === r && game.selectedPos?.col === c
          const isValidMove = game.validMoves.some(m => m.row === r && m.col === c)
          const isPieceMove = game.selectedPos?.row === r && game.selectedPos?.col === c

          return (
            <div
              key={`${r}-${c}`}
              className={`square ${isWhiteSquare(r, c) ? 'white' : 'black'} ${
                isSelected ? 'selected' : ''
              } ${isValidMove ? 'valid-move' : ''}`}
              onClick={() => handleSquareClick(r, c)}
            >
              {piece && (
                <div className={`piece ${piece.color} ${isPieceMove ? 'sele[piece.color]cted-piece' : ''}`}>
                  <span className="piece-symbol">{PIECE_SYMBOLS[piece.type][piece.color]}</span>
                </div>
              )}
              {isValidMove && <div className="valid-indicator"></div>}
            </div>
          )
        })
      )}
    </div>
  )
}
