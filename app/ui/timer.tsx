"use client";

import { useTimer } from "../hook/useTimer";

interface Props {
  duration: number;
  onEnd: () => void;
}

export default function Timer({ duration, onEnd }: Props) {
  const { time } = useTimer(duration, onEnd);

  return <div className="text-xl font-bold">⏳ {time}s</div>;
}
