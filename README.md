# Chess App

A fully functional chess application built with **React + TypeScript + Vite**.

## Features

✓ Full chess piece movement rules  
✓ Valid move highlighting  
✓ Turn-based gameplay (White starts)  
✓ Piece capture support  
✓ Reset/New Game button  
✓ Responsive design  
✓ Fast performance with Vite  

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## How to Play

1. Click on any of your pieces (white moves first)
2. Valid moves will be highlighted with green indicators
3. Click on a highlighted square to move
4. Click "New Game" to reset the board

## Chess Rules Implemented

- **Pawns**: Move forward 1 square (or 2 from starting position), capture diagonally
- **Rooks**: Move any number of squares horizontally or vertically
- **Knights**: Move in an L-shape (2+1 squares)
- **Bishops**: Move any number of squares diagonally
- **Queens**: Combine rook and bishop movement
- **Kings**: Move 1 square in any direction

## Architecture

- `ChessGame.ts` - Core game logic and move validation
- `ChessBoard.tsx` - Chess board visualization
- `App.tsx` - Main application component
- Vite configuration for fast builds and HMR

## Styling

- Modern card-based UI with gradient background
- Responsive grid layout
- Smooth animations and transitions
- Chess-standard board colors (light and dark squares)
- Unicode chess piece symbols

## Future Enhancements

- AI opponent
- Move history / game replay
- Checkmate/check detection
- Castling and en passant moves
- Game save/load
- Online multiplayer
