import { useEffect, useState } from "react";

export function useTimer(duration: number, onEnd: () => void) {
  const [time, setTime] = useState(duration);

  useEffect(() => {
    if (time <= 0) {
      onEnd();
      return;
    }

    const interval = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [time]);

  const reset = () => setTime(duration);

  return { time, reset };
}
