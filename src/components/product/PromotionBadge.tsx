import { Flame, Clock } from "lucide-react";

interface PromotionBadgeProps {
  variant?: "standalone" | "overlay";
}

export function PromotionBadge({ variant = "standalone" }: PromotionBadgeProps) {
  if (variant === "overlay") {
    return (
      <div className="inline-flex items-center gap-1 px-2 py-1 bg-primary/90 text-primary-foreground rounded text-[10px] font-medium backdrop-blur-sm">
        <Clock size={10} className="flex-shrink-0" />
        <span>Oferta Especial</span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg font-medium text-xs mb-3">
      <Flame size={14} className="flex-shrink-0" />
      <span>Oferta Especial</span>
    </div>
  );
}
