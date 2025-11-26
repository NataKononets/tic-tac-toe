import { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo ? winnerInfo.winner : null;
  const isDraw = !winner && squares.every((sq) => sq !== null);
  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "It's a draw!";
  } else {
    status = `Next Player: ${xIsNext ? "X" : "O"}`;
  }
  const [score, setScore] = useState({ X: 0, O: 0 });
  useEffect(() => {
    if (winner) {
      setScore((prevScore) => ({
        ...prevScore,
        [winner]: prevScore[winner] + 1,
      }));
    }
  }, [winner]);
  
  function handleClick(index) {
    if (winner || squares[index]) return;
    const newSquares = squares.slice();
    newSquares[index] = xIsNext ? "X" : "O";
    setSquares(newSquares);
    setXIsNext(!xIsNext);
  }
  function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }
  function isWinningSquare(index) {
    return winnerInfo && winnerInfo.line.includes(index);
  }
  return (
    <div className="container py-4"> 
      <h1 className="mb-4">Tic Tac Toe</h1>
      <div className="mb-3">
        <span>
        Score - X: {score.X} | O: {score.O}
        </span></div>
      <h4 className="mb-3"> 
        {status}
      </h4>
<div className="d-grid" style={{gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px'}}>
  {squares.map((value, index) => (
    <button 
      key={index}
      className={"btn fs-2" + (isWinningSquare(index) ? " btn-success" : " btn-outline-dark")}
      style={{height: '100px'}}
      onClick={() => handleClick(index)}
    >
      {value}
    </button>
  ))}

</div>
<button className="btn btn-secondary mt-3" onClick={handleReset}>
        Reset Game
</button>
<button className="btn btn-outline-secondary ms-2"
        onClick={() => setScore({ X: 0, O: 0 })}>
        Reset Score

</button>
    </div>
    
  );
}
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
    for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return {
        winner: squares[a],
        line: [a, b, c]
      };   
    } 
  }
  return null;
}