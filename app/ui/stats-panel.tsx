"use client";

import { useGame } from "../context/game-context";

export default function StatsPanel() {
  const { state } = useGame();

  return (
    <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-xl text-sm space-y-1">
      <div>⭐ Level : {state.level}</div>
      <div>🔥 Streak : {state.streak}</div>
      <div>🏆 Best : {state.bestStreak}</div>
      <div>✅ Correct : {state.totalCorrect}</div>
      <div>❌ Wrong : {state.totalWrong}</div>
    </div>
  );
}
