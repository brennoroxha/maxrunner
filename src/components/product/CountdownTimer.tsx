import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

interface CountdownTimerProps {
  variant?: "default" | "reinforcement";
}

export function CountdownTimer({ variant = "default" }: CountdownTimerProps) {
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
          // Reset timer when it reaches zero
          return { minutes: 14, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  if (variant === "reinforcement") {
    return (
      <div className="section-box space-y-3">
        <p className="text-sm font-medium text-foreground flex items-center gap-2">
          Condição especial por tempo limitado
        </p>
        <div className="flex items-center gap-2.5">
          <Clock size={16} className="text-muted-foreground flex-shrink-0" />
          <span className="text-xs text-muted-foreground">Oferta termina em breve</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="bg-secondary border border-border/40 px-2.5 py-1.5 rounded-lg">
            <span className="text-lg font-semibold text-foreground font-mono">
              {formatNumber(timeLeft.minutes)}
            </span>
          </div>
          <span className="text-muted-foreground font-medium text-lg">:</span>
          <div className="bg-secondary border border-border/40 px-2.5 py-1.5 rounded-lg">
            <span className="text-lg font-semibold text-foreground font-mono">
              {formatNumber(timeLeft.seconds)}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 pt-4 border-t border-border/50">
      <div className="flex items-center gap-2 mb-2">
        <Clock size={14} className="text-muted-foreground flex-shrink-0" />
        <span className="text-xs text-muted-foreground">Oferta por tempo limitado</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="bg-secondary border border-border/40 px-2.5 py-1.5 rounded-lg">
          <span className="text-lg font-semibold text-foreground font-mono">
            {formatNumber(timeLeft.minutes)}
          </span>
        </div>
        <span className="text-muted-foreground font-medium text-lg">:</span>
        <div className="bg-secondary border border-border/40 px-2.5 py-1.5 rounded-lg">
          <span className="text-lg font-semibold text-foreground font-mono">
            {formatNumber(timeLeft.seconds)}
          </span>
        </div>
      </div>
    </div>
  );
}
