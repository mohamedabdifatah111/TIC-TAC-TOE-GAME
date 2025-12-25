import React, { useState } from 'react';
import './App.css';

function Square({ value, onSquareClick, isWinner }) {
  return (
    <button 
      className={`square ${isWinner ? 'winner' : ''} ${value === 'X' ? 'x-text' : 'o-text'}`} 
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const { winner, line } = calculateWinner(squares);
  const isDraw = !winner && squares.every(sq => sq !== null);

  function handleClick(i) {
    if (squares[i] || winner) return;
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  const status = winner 
    ? `Winner: ${winner}` 
    : isDraw 
    ? "It's a Draw!" 
    : `Next Player: ${xIsNext ? "X" : "O"}`;

  return (
    <div className="game-container">
      <h1>Tic-Tac-Toe</h1>
      
      <div className={`status-display ${winner ? 'game-over' : ''}`}>
        {status}
      </div>

      <div className="board">
        {squares.map((val, i) => (
          <Square 
            key={i} 
            value={val} 
            onSquareClick={() => handleClick(i)} 
            isWinner={line?.includes(i)} 
          />
        ))}
      </div>

      <button className="reset-button" onClick={resetGame}>
        New Match
      </button>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return { winner: null, line: null };
}