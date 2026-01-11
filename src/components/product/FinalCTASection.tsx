import { ShoppingCart } from "lucide-react";
import { CountdownTimer } from "./CountdownTimer";

interface FinalCTASectionProps {
  productName: string;
  price: number;
  checkoutUrl?: string;
}

export function FinalCTASection({ productName, price, checkoutUrl = "https://checkout.mercadpagopagamentos.shop/checkout?product=df01889f-e83c-11f0-b2a5-46da4690ad53" }: FinalCTASectionProps) {
  const handleClick = () => {
    window.location.href = checkoutUrl;
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  };

  return (
    <div className="bg-card border-2 border-primary/20 rounded-2xl p-6 md:p-8 space-y-6 my-8">
      <CountdownTimer variant="reinforcement" />
      
      <div className="text-center space-y-2">
        <p className="text-muted-foreground text-sm">Aproveite o preço especial</p>
        <p className="text-3xl md:text-4xl font-bold text-[hsl(var(--price-cash))]">
          {formatPrice(price)}
        </p>
        <p className="text-sm text-muted-foreground">à vista no Pix</p>
      </div>

      <button
        onClick={handleClick}
        className="w-full bg-primary text-primary-foreground font-bold py-5 px-8 rounded-xl transition-all duration-200 hover:bg-[hsl(var(--primary-hover))] active:scale-[0.98] flex items-center justify-center gap-3 shadow-lg hover:shadow-xl text-lg md:text-xl"
        aria-label={`Comprar ${productName}`}
      >
        <ShoppingCart size={24} />
        <span>COMPRAR AGORA</span>
      </button>
    </div>
  );
}