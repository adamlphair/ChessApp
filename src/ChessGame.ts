import './index.css'

export interface Position {
  row: number
  col: number
}

export type PieceType = 'P' | 'N' | 'B' | 'R' | 'Q' | 'K' | null
export type PieceColor = 'white' | 'black'

export interface Piece {
  type: Exclude<PieceType, null>
  color: PieceColor
}

const INITIAL_BOARD: (Piece | null)[][] = [
  [
    { type: 'R', color: 'black' },
    { type: 'N', color: 'black' },
    { type: 'B', color: 'black' },
    { type: 'Q', color: 'black' },
    { type: 'K', color: 'black' },
    { type: 'B', color: 'black' },
    { type: 'N', color: 'black' },
    { type: 'R', color: 'black' },
  ],
  [
    { type: 'P', color: 'black' },
    { type: 'P', color: 'black' },
    { type: 'P', color: 'black' },
    { type: 'P', color: 'black' },
    { type: 'P', color: 'black' },
    { type: 'P', color: 'black' },
    { type: 'P', color: 'black' },
    { type: 'P', color: 'black' },
  ],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [
    { type: 'P', color: 'white' },
    { type: 'P', color: 'white' },
    { type: 'P', color: 'white' },
    { type: 'P', color: 'white' },
    { type: 'P', color: 'white' },
    { type: 'P', color: 'white' },
    { type: 'P', color: 'white' },
    { type: 'P', color: 'white' },
  ],
  [
    { type: 'R', color: 'white' },
    { type: 'N', color: 'white' },
    { type: 'B', color: 'white' },
    { type: 'Q', color: 'white' },
    { type: 'K', color: 'white' },
    { type: 'B', color: 'white' },
    { type: 'N', color: 'white' },
    { type: 'R', color: 'white' },
  ],
]

export class ChessGame {
  board: (Piece | null)[][] = INITIAL_BOARD.map(row => [...row])
  currentPlayer: PieceColor = 'white'
  selectedPos: Position | null = null
  validMoves: Position[] = []

  isValidPosition(pos: Position): boolean {
    return pos.row >= 0 && pos.row < 8 && pos.col >= 0 && pos.col < 8
  }

  getPiece(pos: Position): Piece | null {
    if (!this.isValidPosition(pos)) return null
    return this.board[pos.row][pos.col]
  }

  setPiece(pos: Position, piece: Piece | null): void {
    if (this.isValidPosition(pos)) {
      this.board[pos.row][pos.col] = piece
    }
  }

  getValidMovesForPiece(pos: Position): Position[] {
    const piece = this.getPiece(pos)
    if (!piece) return []

    const moves: Position[] = []
    const { type, color } = piece

    if (type === 'P') {
      const direction = color === 'white' ? -1 : 1
      const startRow = color === 'white' ? 6 : 1

      // Forward move
      const forwardPos = { row: pos.row + direction, col: pos.col }
      if (this.isValidPosition(forwardPos) && !this.getPiece(forwardPos)) {
        moves.push(forwardPos)

        // Double move from start
        if (pos.row === startRow) {
          const doublePos = { row: pos.row + direction * 2, col: pos.col }
          if (!this.getPiece(doublePos)) {
            moves.push(doublePos)
          }
        }
      }

      // Captures
      for (const dcol of [-1, 1]) {
        const capturePos = { row: pos.row + direction, col: pos.col + dcol }
        const target = this.getPiece(capturePos)
        if (target && target.color !== color) {
          moves.push(capturePos)
        }
      }
    } else if (type === 'N') {
      const knightMoves = [
        [-2, -1], [-2, 1], [-1, -2], [-1, 2],
        [1, -2], [1, 2], [2, -1], [2, 1],
      ]
      for (const [dr, dc] of knightMoves) {
        const newPos = { row: pos.row + dr, col: pos.col + dc }
        const target = this.getPiece(newPos)
        if (this.isValidPosition(newPos) && (!target || target.color !== color)) {
          moves.push(newPos)
        }
      }
    } else if (type === 'B' || type === 'R' || type === 'Q') {
      const directions = []
      if (type === 'R' || type === 'Q') {
        directions.push([0, 1], [0, -1], [1, 0], [-1, 0])
      }
      if (type === 'B' || type === 'Q') {
        directions.push([1, 1], [1, -1], [-1, 1], [-1, -1])
      }

      for (const [dr, dc] of directions) {
        for (let i = 1; i < 8; i++) {
          const newPos = { row: pos.row + dr * i, col: pos.col + dc * i }
          if (!this.isValidPosition(newPos)) break
          const target = this.getPiece(newPos)
          if (!target) {
            moves.push(newPos)
          } else {
            if (target.color !== color) {
              moves.push(newPos)
            }
            break
          }
        }
      }
    } else if (type === 'K') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue
          const newPos = { row: pos.row + dr, col: pos.col + dc }
          const target = this.getPiece(newPos)
          if (this.isValidPosition(newPos) && (!target || target.color !== color)) {
            moves.push(newPos)
          }
        }
      }
    }

    return moves
  }

  selectPiece(pos: Position): void {
    const piece = this.getPiece(pos)
    if (piece && piece.color === this.currentPlayer) {
      this.selectedPos = pos
      this.validMoves = this.getValidMovesForPiece(pos)
    }
  }

  movePiece(toPos: Position): boolean {
    if (!this.selectedPos) return false

    const isValidMove = this.validMoves.some(
      m => m.row === toPos.row && m.col === toPos.col
    )

    if (!isValidMove) return false

    const piece = this.getPiece(this.selectedPos)
    this.setPiece(toPos, piece)
    this.setPiece(this.selectedPos, null)

    this.currentPlayer = this.currentPlayer === 'white' ? 'black' : 'white'
    this.selectedPos = null
    this.validMoves = []

    return true
  }

  reset(): void {
    this.board = INITIAL_BOARD.map(row => [...row])
    this.currentPlayer = 'white'
    this.selectedPos = null
    this.validMoves = []
  }

  getComputerMove(): boolean {
    // Get all valid moves for the computer
    const allMoves: Array<{ from: Position; to: Position; captureValue: number }> = []

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = this.getPiece({ row: r, col: c })
        if (piece && piece.color === this.currentPlayer) {
          const moves = this.getValidMovesForPiece({ row: r, col: c })
          for (const toPos of moves) {
            const targetPiece = this.getPiece(toPos)
            const captureValue = this.getPieceValue(targetPiece)
            allMoves.push({ from: { row: r, col: c }, to: toPos, captureValue })
          }
        }
      }
    }

    if (allMoves.length === 0) return false

    // Prioritize capturing moves, then random
    const capturingMoves = allMoves.filter(m => m.captureValue > 0)
    const selectedMove =
      capturingMoves.length > 0
        ? capturingMoves[Math.floor(Math.random() * capturingMoves.length)]
        : allMoves[Math.floor(Math.random() * allMoves.length)]

    this.selectedPos = selectedMove.from
    return this.movePiece(selectedMove.to)
  }

  private getPieceValue(piece: Piece | null): number {
    if (!piece) return 0
    const values: Record<Exclude<PieceType, null>, number> = {
      P: 1,
      N: 3,
      B: 3,
      R: 5,
      Q: 9,
      K: 0,
    }
    return values[piece.type]
  }
}
