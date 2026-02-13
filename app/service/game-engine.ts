export interface GameState {
  xp: number;
  level: number;
  streak: number;
  bestStreak: number;
  totalCorrect: number;
  totalWrong: number;
}

export const initialGameState: GameState = {
  xp: 0,
  level: 1,
  streak: 0,
  bestStreak: 0,
  totalCorrect: 0,
  totalWrong: 0,
};

export function calculateLevel(xp: number) {
  return Math.floor(xp / 100) + 1;
}

export function correctAnswer(state: GameState): GameState {
  const newStreak = state.streak + 1;
  const bonus = newStreak % 5 === 0 ? 50 : 0;
  const newXp = state.xp + 10 + bonus;

  return {
    ...state,
    xp: newXp,
    level: calculateLevel(newXp),
    streak: newStreak,
    bestStreak: Math.max(state.bestStreak, newStreak),
    totalCorrect: state.totalCorrect + 1,
  };
}

export function wrongAnswer(state: GameState): GameState {
  return {
    ...state,
    streak: 0,
    totalWrong: state.totalWrong + 1,
  };
}
