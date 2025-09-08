import React, { useState } from "react";

const style = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    marginTop: "50px",
  },
  board: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 100px)",
    gridTemplateRows: "repeat(3, 100px)",
    gap: "5px",
  },
  cell: {
    width: "100px",
    height: "100px",
    backgroundColor: "#f0f0f0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "3rem",
    cursor: "pointer",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
  },
  info: {
    marginTop: "20px",
    fontSize: "1.5rem",
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "white",
    cursor: "pointer",
  },
};

function calculateWinner(cells) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columns
    [0, 4, 8],
    [2, 4, 6], // diagonals
  ];

  for (let [a, b, c] of lines) {
    if (
      cells[a] &&
      cells[a] === cells[b] &&
      cells[a] === cells[c]
    ) {
      return cells[a];
    }
  }
  return null;
}

export default function TicTacToe() {
  const [cells, setCells] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(cells);
  const isDraw = !winner && cells.every(cell => cell !== null);

  function handleClick(i) {
    if (cells[i] || winner) return;

    const newCells = cells.slice();
    newCells[i] = xIsNext ? "X" : "O";
    setCells(newCells);
    setXIsNext(!xIsNext);
  }

  function resetGame() {
    setCells(Array(9).fill(null));
    setXIsNext(true);
  }

  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "Game Draw!";
  } else {
    status = `Next player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div style={style.container}>
      <h1>Tic Tac Toe</h1>
      <div style={style.board}>
        {cells.map((cell, i) => (
          <div
            key={i}
            style={style.cell}
            onClick={() => handleClick(i)}
          >
            {cell}
          </div>
        ))}
      </div>
      <div style={style.info}>{status}</div>
      <button style={style.button} onClick={resetGame}>
        Restart Game
      </button>
    </div>
  );
}
