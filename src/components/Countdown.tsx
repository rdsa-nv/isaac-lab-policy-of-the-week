import { useEffect, useMemo, useState } from "react";

const getNextThursday = () => {
  const now = new Date();
  const next = new Date(now);
  const days = (4 - now.getUTCDay() + 7) % 7 || 7;
  next.setUTCDate(now.getUTCDate() + days);
  next.setUTCHours(16, 0, 0, 0);
  return next;
};

export function Countdown() {
  const nextDrop = useMemo(getNextThursday, []);
  const [remaining, setRemaining] = useState(nextDrop.getTime() - Date.now());

  useEffect(() => {
    const interval = window.setInterval(
      () => setRemaining(Math.max(0, nextDrop.getTime() - Date.now())),
      1000,
    );
    return () => window.clearInterval(interval);
  }, [nextDrop]);

  const days = Math.floor(remaining / 86_400_000);
  const hours = Math.floor((remaining / 3_600_000) % 24);
  const minutes = Math.floor((remaining / 60_000) % 60);

  return (
    <span className="countdown" aria-label={`${days} days, ${hours} hours until the next drop`}>
      {days.toString().padStart(2, "0")}D : {hours.toString().padStart(2, "0")}H :{" "}
      {minutes.toString().padStart(2, "0")}M
    </span>
  );
}
