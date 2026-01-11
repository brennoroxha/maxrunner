import { ShoppingCart, Shield, Award, CheckCircle, Lock } from "lucide-react";

interface SecurityBlockProps {
  onBuyClick: () => void;
}

const securityItems = [
  { icon: Shield, text: "Compra segura" },
  { icon: Award, text: "Garantia de fábrica" },
  { icon: CheckCircle, text: "Produto testado" },
  { icon: Lock, text: "Pagamento protegido" },
];

export function SecurityBlock({ onBuyClick }: SecurityBlockProps) {
  return (
    <div className="section-box space-y-5">
      <h2 className="text-lg font-semibold text-foreground text-center">
        Sua compra protegida
      </h2>
      
      {/* Selos visuais - Clean grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {securityItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-2.5 p-3 bg-secondary/30 border border-border/30 rounded-lg"
            >
              <Icon size={16} className="text-accent flex-shrink-0" />
              <span className="text-foreground text-xs">
                {item.text}
              </span>
            </div>
          );
        })}
      </div>
      
      {/* Texto de apoio */}
      <p className="text-center text-muted-foreground text-sm">
        Ferramenta completa para quem busca potência, versatilidade e praticidade.
      </p>
      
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
