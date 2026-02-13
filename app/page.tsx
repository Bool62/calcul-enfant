"use client";

import { useState, useRef, useEffect } from "react";
import { generateOperation } from "./service/math";
import NumberButton from "./ui/number-button";
import Settings from "./ui/settings";
import Confetti from "react-confetti";
import { useGame } from "./context/game-context";
import StatsPanel from "./ui/stats-panel";
import XPBar from "./ui/xp-bar";
import AchievementToast from "./ui/achievement-toast";
import { Check, RotateCcw } from "lucide-react";
import Timer from "./ui/timer";

type ListResult = {
  id: number;
  label: string;
  resultState: boolean;
};

export default function Home() {
  const { state, correct, wrong } = useGame();

  const [inputUser, setInputUser] = useState("");
  const [operationType, setOperationType] = useState("+");
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(5);
  const [operationRunning, setOperationRunning] = useState(
    generateOperation(operationType, minValue, maxValue)
  );
  const [listeResult, setListeResult] = useState<ListResult[]>([]);

  const [statsOpen, setStatsOpen] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);

  const [showConfetti, setShowConfetti] = useState(false);

  const [achievement, setAchievement] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    resultsRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [listeResult]);

  const toggleStats = () => {
    if (statsOpen) {
      setStatsOpen(false);
      setTimeout(() => setStatsVisible(false), 300);
    } else {
      setStatsVisible(true);
      setTimeout(() => setStatsOpen(true), 10);
    }
  };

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
      correct(); // XP + stats global

      const newStreak = state.streak + 1;

      // Confetti tous les 5 streak
      if (newStreak % 5 === 0) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }

      // 🏆 Achievement
      if (newStreak === 5) {
        triggerAchievement("🔥 Série de 5 !");
      } else if (newStreak === 10) {
        triggerAchievement("🚀 Série de 10 !");
      } else if (newStreak === 20) {
        triggerAchievement("👑 Incroyable ! 20 !");
      }

      new Audio("/sounds/correct.wav").play().catch(() => {});
    } else {
      wrong(); // reset streak global
      new Audio("/sounds/incorrect.wav").play().catch(() => {});
    }

    const newResult: ListResult = {
      // eslint-disable-next-line react-hooks/purity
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

  const getTheme = () => {
    if (state.streak >= 10) return "from-red-500 to-orange-500";
    if (state.streak >= 5) return "from-yellow-400 to-orange-400";
    return "from-zinc-100 to-zinc-200";
  };

  const triggerAchievement = (message: string) => {
    setAchievement(message);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <div
      className={`flex min-h-screen items-center justify-center bg-gradient-to-br ${getTheme()} dark:from-zinc-900 dark:to-black p-4 transition-all`}
    >
      <main className="flex w-full max-w-md flex-col rounded-3xl bg-white dark:bg-zinc-900 shadow-2xl p-6 relative">
        {/* Confetti */}
        {showConfetti && (
          <Confetti
            width={typeof window !== "undefined" ? window.innerWidth : 300}
            height={typeof window !== "undefined" ? window.innerHeight : 300}
            recycle={false}
          />
        )}

        {showToast && achievement && <AchievementToast title={achievement} />}

        {/* ====== BOUTON SETTINGS ====== */}
        <button
          onClick={toggleSettings}
          className="mt-4 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl font-semibold shadow-lg transition"
        >
          ⚙️ Paramètres
        </button>

        {/* ====== SETTINGS ANIMÉ ====== */}
        <div className="">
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

        {/* ====== BOUTON STATS ====== */}
        <button
          onClick={toggleStats}
          className="mt-4 mb-4 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl font-semibold shadow-lg transition"
        >
          📊 Stats
        </button>

        {/* ====== STATS ANIMÉ ====== */}
        <div className="">
          {statsVisible && (
            <>
              <div
                className={statsOpen ? "animate-slideDown" : "animate-slideUp"}
              >
                <StatsPanel />
              </div>
              <div
                ref={resultsRef}
                className="max-h-40 overflow-y-auto flex flex-col-reverse gap-2 pr-2 mb-4"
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
            </>
          )}
        </div>

        {/* XP BAR */}
        <XPBar />

        {/* ====== DERNIÈRE RÉPONSE ====== */}
        <div
          ref={resultsRef}
          className="max-h-40 mt-4 overflow-y-auto flex flex-col gap-2 pr-2"
        >
          {listeResult.length > 0 &&
            (() => {
              const last = listeResult[0];
              return (
                <div
                  key={last.id}
                  className={`
          px-4 py-2 rounded-xl text-right text-white text-sm font-medium
          shadow transition-all animate-slideDown
          ${last.resultState ? "bg-green-500" : "bg-red-500 animate-shake"}
        `}
                >
                  {last.label}
                </div>
              );
            })()}
        </div>

        {/* STREAK VISUEL */}
        {state.streak > 1 && (
          <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-2">
            🔥 Streak : {state.streak} réponses correctes !
          </div>
        )}

        {/* TODO timer  
        <Timer duration={60} onEnd={()=>(console.log("ok"))} />
        */}

        {/* ====== RESULTATS + OPERATION ====== */}
        <div className="flex flex-col gap-4 mt-4 mb-6">
          <div className="bg-yellow-100 dark:bg-yellow-900 text-right px-4 py-3 rounded-xl font-semibold text-lg shadow-inner">
            {operationRunning}
          </div>
        </div>

        {/* ====== DISPLAY ====== */}
        <div className="bg-indigo-600 text-white text-right text-2xl font-bold px-5 py-4 rounded-2xl shadow-inner mb-6 min-h-[60px] flex items-center justify-end">
          {inputUser || "0"}
        </div>

        {/* ====== GRID CLAVIER ====== */}
        <div className="grid grid-cols-4 gap-4">
          {/* ===== COLONNES CHIFFRES (3 colonnes) ===== */}
          <div className="col-span-3 grid grid-cols-3 gap-4">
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
          </div>

          {/* ===== COLONNE DROITE ACTIONS ===== */}
          <div className="flex flex-col gap-4">
            {/* Ligne boutons côte à côte */}
            <div className="flex flex-1 gap-4">
              {/* RESET à gauche */}
              <button
                onClick={handleReset}
                className="flex-1 rounded-2xl bg-zinc-200 dark:bg-zinc-700
                   flex items-center justify-center
                   shadow-lg hover:bg-zinc-300
                   dark:hover:bg-zinc-600
                   active:scale-95 transition transform"
              >
                <RotateCcw size={28} />
              </button>

              {/* VALIDER à droite */}
              <button
                onClick={handleValidate}
                className="flex-1 rounded-2xl bg-green-500
                   flex items-center justify-center
                   text-white shadow-lg
                   hover:bg-green-600
                   active:scale-95 transition transform"
              >
                <Check size={32} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
