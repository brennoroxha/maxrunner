import { ShoppingCart } from "lucide-react";
import { SocialProof } from "./SocialProof";

interface HeroSectionProps {
  onBuyClick: () => void;
}

export function HeroSection({ onBuyClick }: HeroSectionProps) {
  return (
    <div className="text-center space-y-5 md:space-y-6">
      {/* Social Proof - Discreto e confiável */}
      <SocialProof />
      
      {/* Headline - Clean e bem espaçado */}
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground leading-snug tracking-tight">
        Fure e Parafuse com Potência Profissional, Sem Esforço e Sem Fio
      </h1>
      
      {/* Subheadline - Leitura confortável */}
      <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
        Parafusadeira 48V com 2 baterias, 32Nm de torque e kit completo de acessórios para qualquer projeto.
      </p>
      
      {/* CTA Principal - Elegante e natural */}
      <div className="pt-4 md:pt-5">
        <button
          onClick={onBuyClick}
          className="w-full sm:w-auto min-w-[260px] bg-primary text-primary-foreground font-semibold py-4 px-8 rounded-xl transition-colors duration-150 flex items-center justify-center gap-2.5 text-base mx-auto"
          aria-label="Comprar agora"
        >
          <ShoppingCart size={20} />
          <span>Comprar Agora</span>
        </button>
      </div>
    </div>
  );
}
