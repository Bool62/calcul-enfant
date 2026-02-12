"use client";

import { useState, useRef, useEffect } from "react";
import { generateOperation } from "./service/math";
import NumberButton from "./ui/number-button";

type ListResult = {
  id: number;
  label: string;
  resultState: boolean;
};

export default function Home() {
  const [inputUser, setInputUser] = useState("");
  const [operationRunning, setOperationRunning] = useState(generateOperation());
  const [listeResult, setListeResult] = useState<ListResult[]>([]);

  const resultsRef = useRef<HTMLDivElement>(null);

  // Auto-scroll vers le dernier résultat
  useEffect(() => {
    resultsRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [listeResult]);

  const handleNumberClick = (value: number) => {
    setInputUser((prev) => prev + value.toString());
  };

  const handleValidate = () => {
    const [a, , b] = operationRunning.split(" ");
    const correctResult = Number(a) + Number(b);
    const isCorrect = Number(inputUser) === correctResult;

    const newResult: ListResult = {
      id: Date.now(),
      label: `${operationRunning} = ${inputUser}`,
      resultState: isCorrect,
    };

    setListeResult((prev) => [newResult, ...prev]);
    setInputUser("");
    setOperationRunning(generateOperation());
  };

  const handleReset = () => {
    setInputUser("");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-black p-4">
      <main className="flex w-full max-w-md flex-col rounded-3xl bg-white dark:bg-zinc-900 shadow-2xl p-6">

        {/* ====== HEADER ====== */}
        <div className="flex flex-col gap-4 mb-6">

          {/* Operation running */}
          <div className="bg-yellow-100 dark:bg-yellow-900 text-right px-4 py-3 rounded-xl font-semibold text-lg shadow-inner">
            {operationRunning}
          </div>

          {/* Résultats avec slide stack */}
          <div
            ref={resultsRef}
            className="max-h-40 overflow-y-auto flex flex-col-reverse gap-2 pr-2"
          >
            {listeResult.map((result) => (
              <div
                key={result.id}
                className={`
                  px-4 py-2 rounded-xl text-right text-white text-sm font-medium
                  shadow transition-all animate-slideDown
                  ${result.resultState ? "bg-green-500" : "bg-red-500"}
                `}
              >
                {result.label}
              </div>
            ))}
          </div>
        </div>

        {/* ====== DISPLAY ====== */}
        <div className="bg-indigo-600 text-white text-right text-2xl font-bold px-5 py-4 rounded-2xl shadow-inner mb-6 min-h-[60px] flex items-center justify-end">
          {inputUser || "0"}
        </div>

        {/* ====== GRID CLAVIER ====== */}
        <div className="grid grid-cols-3 gap-4">

          {/* Chiffres 7-9, 4-6, 1-3 */}
          {[7,8,9,4,5,6,1,2,3].map((num) => (
            <NumberButton
              key={num}
              value={num}
              onClick={handleNumberClick}
              className="active:scale-95 transition transform shadow-md"
            />
          ))}

          {/* 0 centré */}
          <div></div>
          <NumberButton
            value={0}
            onClick={handleNumberClick}
            className="active:scale-95 transition transform shadow-md"
          />
          <div></div>

          {/* Valider pleine largeur */}
          <button
            onClick={handleValidate}
            className="col-span-3 rounded-2xl bg-green-500 py-3 text-white font-semibold text-lg shadow-lg hover:bg-green-600 active:scale-95 transition transform"
          >
            Valider
          </button>

          {/* Reset pleine largeur */}
          <button
            onClick={handleReset}
            className="col-span-3 rounded-2xl bg-zinc-200 dark:bg-zinc-700 py-2 text-sm font-medium text-zinc-800 dark:text-white hover:bg-zinc-300 dark:hover:bg-zinc-600 transition"
          >
            Reset
          </button>

        </div>
      </main>
    </div>
  );
}
