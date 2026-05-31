import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  xWins: 0,
  oWins: 0,
  draws: 0,
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    recordResult: (state, action) => {
      if (action.payload === 'X') state.xWins += 1;
      else if (action.payload === 'O') state.oWins += 1;
      else if (action.payload === 'draw') state.draws += 1;
    },
    resetStats: () => initialState,
  },
});

export const { recordResult, resetStats } = gameSlice.actions;
export default gameSlice.reducer;
