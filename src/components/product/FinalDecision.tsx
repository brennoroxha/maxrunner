import { ShoppingCart } from "lucide-react";

interface FinalDecisionProps {
  onBuyClick: () => void;
}

export function FinalDecision({ onBuyClick }: FinalDecisionProps) {
  return (
    <div className="section-box space-y-5 text-center">
      {/* Texto curto e direto */}
      <p className="text-base font-medium text-foreground">
        Última chance de aproveitar essa condição especial hoje.
      </p>
      
      {/* CTA Final - Elegante */}
      <button
        onClick={onBuyClick}
        className="w-full bg-primary text-primary-foreground font-semibold py-4 px-8 rounded-xl transition-colors duration-150 flex items-center justify-center gap-2.5 text-base"
        aria-label="Comprar agora"
      >
        <ShoppingCart size={20} />
        <span>Comprar Agora</span>
      </button>
    </div>
  );
}
