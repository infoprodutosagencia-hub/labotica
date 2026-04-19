import { useEffect, useState } from "react";

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() => {
    // Start with 23:59:59 approximately in seconds
    return 24 * 60 * 60 - 1;
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : prev));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="font-heading text-2xl md:text-3xl text-green-core tabular-nums tracking-widest text-center">
      {pad(hours)}:{pad(minutes)}:{pad(seconds)}
    </div>
  );
}
