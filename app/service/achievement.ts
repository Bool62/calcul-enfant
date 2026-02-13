import { GameState } from "./game-engine";

export interface Achievement {
  id: string;
  title: string;
  condition: (state: GameState) => boolean;
}

export const achievements: Achievement[] = [
  {
    id: "streak10",
    title: "🔥 10 réponses d'affilée !",
    condition: (state) => state.streak === 10,
  },
  {
    id: "correct50",
    title: "🧠 50 bonnes réponses",
    condition: (state) => state.totalCorrect === 50,
  },
  {
    id: "level5",
    title: "⭐ Niveau 5 atteint",
    condition: (state) => state.level === 5,
  },
];
