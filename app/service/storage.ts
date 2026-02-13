import { GameState, initialGameState } from "./game-engine";

const KEY = "math-game-state";

export function saveGame(state: GameState) {
  if (typeof window !== "undefined") {
    localStorage.setItem(KEY, JSON.stringify(state));
  }
}

export function loadGame(): GameState {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(KEY);
    return stored ? JSON.parse(stored) : initialGameState;
  }
  return initialGameState;
}
