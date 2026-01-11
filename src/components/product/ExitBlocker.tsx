import { ShoppingCart, Lock, Zap, Shield } from "lucide-react";

interface ExitBlockerProps {
  onBuyClick: () => void;
}

export function ExitBlocker({ onBuyClick }: ExitBlockerProps) {
  return (
    <div className="space-y-4">
      {/* CTA com micro-copy de bloqueio - Elegante */}
      <button
        onClick={onBuyClick}
        className="w-full bg-primary text-primary-foreground font-semibold py-4 px-6 rounded-xl transition-colors duration-150 flex items-center justify-center gap-2.5 text-base"
        aria-label="Comprar agora"
      >
        <ShoppingCart size={20} />
        <span>Comprar Agora</span>
      </button>
      
      {/* Micro-copy - Discreto */}
      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Lock size={12} />
          <span>Pagamento protegido</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Zap size={12} />
          <span>Processo rápido</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Shield size={12} />
          <span>Garantia inclusa</span>
        </div>
      </div>
    </div>
  );
}
