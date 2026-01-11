import { ShoppingCart, Lock } from "lucide-react";

interface StickyCTAProps {
  productName: string;
  price: number;
  checkoutUrl?: string;
}

export function StickyCTA({ productName, price, checkoutUrl = "https://checkout.mercadpagopagamentos.shop/checkout?product=df01889f-e83c-11f0-b2a5-46da4690ad53" }: StickyCTAProps) {
  const handleClick = () => {
    window.location.href = checkoutUrl;
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-t border-border/60 px-4 py-3 md:hidden safe-area-bottom">
      <div className="flex items-center gap-4">
        <div className="flex flex-col min-w-fit">
          <span className="text-xs text-muted-foreground">Preço à vista</span>
          <span className="text-lg font-semibold text-[hsl(var(--price-cash))]">
            {formatPrice(price)}
          </span>
        </div>
        <button
          onClick={handleClick}
          className="flex-1 bg-primary text-primary-foreground font-semibold py-3.5 px-5 rounded-xl transition-colors duration-150 flex items-center justify-center gap-2 text-sm"
          aria-label={`Comprar ${productName}`}
        >
          <ShoppingCart size={18} />
          <span>Comprar Agora</span>
        </button>
      </div>
      {/* Micro-copy segurança - mais discreto */}
      <div className="flex items-center justify-center gap-1.5 mt-2 text-[11px] text-muted-foreground/80">
        <Lock size={10} />
        <span>Pagamento protegido</span>
      </div>
    </div>
  );
}