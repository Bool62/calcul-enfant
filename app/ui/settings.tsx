"use client";

import { useState } from "react";

type SettingsProps = {
  operation: string;
  setOperation: (op: string) => void;
  min: number;
  setMin: (n: number) => void;
  max: number;
  setMax: (n: number) => void;
};

// Composant Settings
export default function Settings({
  operation,
  setOperation,
  min,
  setMin,
  max,
  setMax,
}: {
  operation: string;
  setOperation: (op: string) => void;
  min: number;
  setMin: (n: number) => void;
  max: number;
  setMax: (n: number) => void;
}) {
  return (
    <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-2xl shadow-md flex flex-col gap-4 transition-all duration-300">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        Paramètres
      </h2>

      <div className="flex items-center gap-2">
        <label className="text-sm font-medium w-32 text-zinc-800 dark:text-zinc-200">
          Opération :
        </label>
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          className="flex-1 px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white"
        >
          <option value="+">Addition (+)</option>
          <option value="-">Soustraction (-)</option>
          <option value="*">Multiplication (*)</option>
          <option value="/">Division (/)</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm font-medium w-32 text-zinc-800 dark:text-zinc-200">
          Valeur min :
        </label>
        <input
          type="number"
          value={min}
          onChange={(e) => setMin(Number(e.target.value))}
          className="flex-1 px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white"
        />
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm font-medium w-32 text-zinc-800 dark:text-zinc-200">
          Valeur max :
        </label>
        <input
          type="number"
          value={max}
          onChange={(e) => setMax(Number(e.target.value))}
          className="flex-1 px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white"
        />
      </div>
    </div>
  );
}
