import { Shield, Truck, CreditCard, RotateCcw } from "lucide-react";

export function TrustBadges() {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      <div className="trust-badge p-3 bg-secondary/50 border border-border/40 rounded-lg">
        <Shield size={16} className="text-accent flex-shrink-0" />
        <span className="text-xs">Compra 100% Segura</span>
      </div>
      <div className="trust-badge p-3 bg-secondary/50 border border-border/40 rounded-lg">
        <Truck size={16} className="text-accent flex-shrink-0" />
        <span className="text-xs">Entrega Garantida</span>
      </div>
      <div className="trust-badge p-3 bg-secondary/50 border border-border/40 rounded-lg">
        <CreditCard size={16} className="text-accent flex-shrink-0" />
        <span className="text-xs">Até 12x sem juros</span>
      </div>
      <div className="trust-badge p-3 bg-secondary/50 border border-border/40 rounded-lg">
        <RotateCcw size={16} className="text-accent flex-shrink-0" />
        <span className="text-xs">7 dias para troca</span>
      </div>
    </div>
  );
}