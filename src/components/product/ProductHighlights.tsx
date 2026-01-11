import { Zap, Shield, Award, Wrench, CheckCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Highlight {
  icon: LucideIcon;
  text: string;
}

interface ProductHighlightsProps {
  highlights?: Highlight[];
}

const defaultHighlights: Highlight[] = [
  { icon: Zap, text: "32Nm de Torque" },
  { icon: Shield, text: "90 Dias de Garantia" },
  { icon: Award, text: "2 Baterias Inclusas" },
  { icon: Wrench, text: "Kit Completo" },
  { icon: CheckCircle, text: "Pronta Entrega" },
];

export function ProductHighlights({ highlights = defaultHighlights }: ProductHighlightsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {highlights.map((highlight, index) => {
        const Icon = highlight.icon;
        return (
          <div
            key={index}
            className="flex items-center gap-2 px-3 py-2 bg-secondary/40 rounded-lg text-xs border border-border/30"
          >
            <Icon size={14} className="text-primary flex-shrink-0" />
            <span className="text-foreground font-medium">{highlight.text}</span>
          </div>
        );
      })}
    </div>
  );
}
