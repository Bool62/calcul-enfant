"use client";

import { useState, useRef, useEffect } from "react";
import { generateOperation } from "./service/math";
import NumberButton from "./ui/number-button";
import Settings from "./ui/settings";
import Confetti from "react-confetti";

type ListResult = {
  id: number;
  label: string;
  resultState: boolean;
};

export default function Home() {
  const [inputUser, setInputUser] = useState("");
  const [operationType, setOperationType] = useState("+");
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(5);
  const [operationRunning, setOperationRunning] = useState(
    generateOperation(operationType, minValue, maxValue)
  );
  const [listeResult, setListeResult] = useState<ListResult[]>([]);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);

  const [streak, setStreak] = useState(0); // compteur streak
  const [showConfetti, setShowConfetti] = useState(false); // confettis

  const resultsRef = useRef<HTMLDivElement>(null);

  // Auto-scroll résultats
  useEffect(() => {
    resultsRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [listeResult]);

  const toggleSettings = () => {
    if (settingsOpen) {
      setSettingsOpen(false);
      setTimeout(() => setSettingsVisible(false), 300);
    } else {
      setSettingsVisible(true);
      setTimeout(() => setSettingsOpen(true), 10);
    }
  };

  const handleNumberClick = (value: number) => {
    setInputUser((prev) => prev + value.toString());
  };

  const handleValidate = () => {
    const [a, , b] = operationRunning.split(" ");
    let correctResult: number;
    switch (operationType) {
      case "+":
        correctResult = Number(a) + Number(b);
        break;
      case "-":
        correctResult = Number(a) - Number(b);
        break;
      case "*":
        correctResult = Number(a) * Number(b);
        break;
      case "/":
        correctResult = Number(b) !== 0 ? Number(a) / Number(b) : 0;
        break;
      default:
        correctResult = Number(a) + Number(b);
    }

    const isCorrect = Number(inputUser) === correctResult;

    if (isCorrect) {
      setStreak((prev) => prev + 1);
      if (streak % 5 == 0) {
        setShowConfetti(true);
      }
      setTimeout(() => setShowConfetti(false), 5000); // confettis 5s
      new Audio("/sounds/correct.wav").play().catch(() => {}); // son correct
    } else {
      setStreak(0);
      new Audio("/sounds/incorrect.wav").play().catch(() => {}); // son erreur
    }

    const newResult: ListResult = {
      id: Date.now(),
      label: `${operationRunning} = ${inputUser}`,
      resultState: isCorrect,
    };

    setListeResult((prev) => [newResult, ...prev]);
    setInputUser("");
    setOperationRunning(generateOperation(operationType, minValue, maxValue));
  };

  const handleReset = () => {
    setInputUser("");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-black p-4">
      <main className="flex w-full max-w-md flex-col rounded-3xl bg-white dark:bg-zinc-900 shadow-2xl p-6 relative">
        {/* Confetti */}
        {showConfetti && (
          <Confetti
            width={window.innerWidth}
            height={window.innerHeight}
          />
        )}

        {/* ====== BOUTON SETTINGS ====== */}
        <button
          onClick={toggleSettings}
          className="mb-4 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl font-semibold shadow-lg transition"
        >
          ⚙️ Paramètres
        </button>

        {/* ====== SETTINGS ANIMÉ ====== */}
        <div className="mb-6">
          {settingsVisible && (
            <div
              className={settingsOpen ? "animate-slideDown" : "animate-slideUp"}
            >
              <Settings
                operation={operationType}
                setOperation={setOperationType}
                min={minValue}
                setMin={setMinValue}
                max={maxValue}
                setMax={setMaxValue}
              />
            </div>
          )}
        </div>

        {/* ====== ZONE RESULTATS ====== */}
        <div className="flex flex-col gap-4 mb-6">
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
                  ${
                    result.resultState
                      ? "bg-green-500"
                      : "bg-red-500 animate-shake"
                  }
                `}
              >
                {result.label}
              </div>
            ))}
          </div>
          <div className="bg-yellow-100 dark:bg-yellow-900 text-right px-4 py-3 rounded-xl font-semibold text-lg shadow-inner">
            {operationRunning}
          </div>

          {/* Streak */}
          {streak > 1 && (
            <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-2">
              🔥 Streak : {streak} réponses correctes !
            </div>
          )}
        </div>

        {/* ====== DISPLAY ====== */}
        <div className="bg-indigo-600 text-white text-right text-2xl font-bold px-5 py-4 rounded-2xl shadow-inner mb-6 min-h-[60px] flex items-center justify-end">
          {inputUser || "0"}
        </div>

        {/* ====== GRID CLAVIER ====== */}
        <div className="grid grid-cols-3 gap-4">
          {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((num) => (
            <NumberButton
              key={num}
              value={num}
              onClick={handleNumberClick}
              className="active:scale-95 transition transform shadow-md"
            />
          ))}

          <div></div>
          <NumberButton
            value={0}
            onClick={handleNumberClick}
            className="active:scale-95 transition transform shadow-md"
          />
          <div></div>

          <button
            onClick={handleValidate}
            className="col-span-3 rounded-2xl bg-green-500 py-3 text-white font-semibold text-lg shadow-lg hover:bg-green-600 active:scale-95 transition transform"
          >
            Valider
          </button>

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
