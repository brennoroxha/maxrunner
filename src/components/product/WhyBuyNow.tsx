import { ShoppingCart, Zap, Target, Settings, Wrench, Package } from "lucide-react";

interface WhyBuyNowProps {
  onBuyClick: () => void;
}

const reasons = [
  { icon: Zap, text: "32Nm de torque para trabalhos pesados" },
  { icon: Target, text: "Precisão com 17+1 níveis de ajuste" },
  { icon: Settings, text: "Velocidade variável e reversível" },
  { icon: Wrench, text: "2 baterias para uso contínuo" },
  { icon: Package, text: "Kit completo com maleta e acessórios" },
];

export function WhyBuyNow({ onBuyClick }: WhyBuyNowProps) {
  return (
    <div className="section-box space-y-6">
      <h2 className="text-lg font-semibold text-foreground text-center">
        Por que comprar agora?
      </h2>
      
      <div className="space-y-3">
        {reasons.map((reason, index) => {
          const Icon = reason.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-3 p-3.5 bg-secondary/30 rounded-lg border border-border/30"
            >
              <div className="flex-shrink-0 w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon size={18} className="text-primary" />
              </div>
              <span className="text-foreground text-sm">
                {reason.text}
              </span>
            </div>
          );
        })}
      </div>
      
      {/* CTA - Elegante */}
      <button
        onClick={onBuyClick}
        className="w-full bg-primary text-primary-foreground font-semibold py-4 px-6 rounded-xl transition-colors duration-150 flex items-center justify-center gap-2.5 text-base"
        aria-label="Comprar agora"
      >
        <ShoppingCart size={20} />
        <span>Comprar Agora</span>
      </button>
    </div>
  );
}
