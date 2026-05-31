import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useContext } from 'react';
import Board from './components/Board';
import Stats from './components/Stats';
import { GameContext } from './context/GameStore';
import styles from './App.module.css';

function App() {
  const { gameTitle } = useContext(GameContext);

  return (
    <Router>
      <h1 className={styles.appTitle}>{gameTitle}</h1>

      <nav className={styles.nav}>
        <Link to="/">Game</Link>
        <Link to="/about">Stats</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Board />} />
        <Route path="/about" element={<Stats />} />
      </Routes>
    </Router>
  );
}

export default App;
