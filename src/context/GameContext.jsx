import { GameContext } from './GameStore';

export const GameProvider = ({ children }) => {
  const gameInfo = {
    gameTitle: 'Tic-Tac-Toe',
  };

  return (
    <GameContext.Provider value={gameInfo}>
      {children}
    </GameContext.Provider>
  );
};
