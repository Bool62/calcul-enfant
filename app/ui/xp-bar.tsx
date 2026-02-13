"use client";

import { useGame } from "../context/game-context";

export default function XPBar() {
  const { state } = useGame();
  const progress = state.xp % 100;

  return (
    <div className="w-full bg-gray-300 h-4 rounded-xl">
      <div
        className="bg-green-500 h-4 rounded-xl transition-all"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
