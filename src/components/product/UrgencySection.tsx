import { useState, useEffect } from "react";
import { Clock, Flame } from "lucide-react";

export function UrgencySection() {
  const [timeLeft, setTimeLeft] = useState({
    minutes: 14,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        } else {
          return { minutes: 14, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  return (
    <div className="section-box space-y-4">
      {/* Selo - Discreto e institucional */}
      <div className="flex items-center justify-center">
        <div className="inline-flex items-center gap-2 bg-secondary border border-border/50 text-foreground font-medium px-3 py-1.5 rounded-full text-sm">
          <Flame size={14} className="text-primary" />
          <span>Oferta por tempo limitado</span>
        </div>
      </div>
      
      {/* Copy Fixa */}
      <p className="text-center text-muted-foreground text-sm">
        Condição especial disponível apenas hoje
      </p>
      
      {/* Cronômetro - Clean */}
      <div className="flex items-center justify-center gap-2.5">
        <Clock size={18} className="text-muted-foreground" />
        <div className="flex items-center gap-1.5">
          <div className="bg-secondary border border-border/50 px-3 py-2 rounded-lg">
            <span className="text-xl font-semibold font-mono text-foreground">
              {formatNumber(timeLeft.minutes)}
            </span>
          </div>
          <span className="text-muted-foreground font-medium text-xl">:</span>
          <div className="bg-secondary border border-border/50 px-3 py-2 rounded-lg">
            <span className="text-xl font-semibold font-mono text-foreground">
              {formatNumber(timeLeft.seconds)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
