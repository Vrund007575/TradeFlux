import { useEffect, useState } from "react";
export function useCountdown() {
  const [remaining, setRemaining] = useState(60);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    const deadline = Date.now() + 60000;
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (!seconds) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [cycle]);
  return {
    remaining,
    restart: () => {
      setRemaining(60);
      setCycle((n) => n + 1);
    },
  };
}
