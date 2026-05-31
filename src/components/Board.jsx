import styles from './Board.module.css';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { recordResult } from '../store/gameSlice';
import PlayerForm from './PlayerForm';

function Board() {
  const dispatch = useDispatch();
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [players, setPlayers] = useState({ playerX: 'Player X', playerO: 'Player O' });
  const [gameStarted, setGameStarted] = useState(false);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = xIsNext ? 'X' : 'O';
    setBoard(newBoard);

    const currentWinner = calculateWinner(newBoard);
    if (currentWinner) {
      dispatch(recordResult(currentWinner));
    } else if (newBoard.every((cell) => cell !== null)) {
      dispatch(recordResult('draw'));
    }

    setXIsNext(!xIsNext);
  };

  const startGame = (data) => {
    setPlayers({
      playerX: data.playerX.trim() || 'Player X',
      playerO: data.playerO.trim() || 'Player O',
    });
    setGameStarted(true);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  const getStatus = () => {
    if (winner) return `Winner: ${winner === 'X' ? players.playerX : players.playerO}`;
    if (isDraw) return 'Draw!';
    return `Next player: ${xIsNext ? players.playerX : players.playerO}`;
  };

  if (!gameStarted) {
    return (
      <div className={styles.container}>
        <h2 className={styles.title}>Enter player names</h2>
        <PlayerForm onSubmit={startGame} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{getStatus()}</h2>

      <div className={styles.grid}>
        {board.map((value, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className={styles.cell}
          >
            {value}
          </button>
        ))}
      </div>

      <button onClick={resetGame} className={styles.resetBtn}>
        Reset Game
      </button>
    </div>
  );
}

export default Board;
