"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { GameState, initialGameState, correctAnswer, wrongAnswer } from "../service/game-engine";
import { loadGame, saveGame } from "../service/storage";

interface GameContextType {
  state: GameState;
  correct: () => void;
  wrong: () => void;
  reset: () => void;
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(initialGameState);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(loadGame());
  }, []);

  useEffect(() => {
    saveGame(state);
  }, [state]);

  const correct = () => {
    setState((prev) => correctAnswer(prev));
  };

  const wrong = () => {
    setState((prev) => wrongAnswer(prev));
  };

  const reset = () => {
    setState(initialGameState);
  };

  return (
    <GameContext.Provider value={{ state, correct, wrong, reset }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used inside GameProvider");
  }
  return context;
}
