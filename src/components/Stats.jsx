import { useSelector } from 'react-redux';
import styles from './Stats.module.css';

function Stats() {
  const { xWins, oWins, draws } = useSelector(state => state.game);
  const totalGames = xWins + oWins + draws;

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2>Game Statistics</h2>
        <ul className={styles.list}>
          <li>Total games played <span className={styles.value}>{totalGames}</span></li>
          <li>X wins <span className={styles.value}>{xWins}</span></li>
          <li>O wins <span className={styles.value}>{oWins}</span></li>
          <li>Draws <span className={styles.value}>{draws}</span></li>
        </ul>
      </div>
    </div>
  );
}

export default Stats;
