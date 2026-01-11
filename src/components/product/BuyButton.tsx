interface BuyButtonProps {
  productId: string;
  productName: string;
  checkoutUrl?: string;
  disabled?: boolean;
}

export function BuyButton({ productName, checkoutUrl = "https://checkout.mercadpagopagamentos.shop/checkout?product=df01889f-e83c-11f0-b2a5-46da4690ad53", disabled = false }: BuyButtonProps) {
  const handleClick = () => {
    if (!disabled) {
      window.location.href = checkoutUrl;
    }
  };

  return (
    <button 
      onClick={handleClick} 
      disabled={disabled}
      className={`w-full font-medium py-3.5 px-6 rounded-full transition-colors duration-150 text-base ${
        disabled 
          ? "bg-muted text-muted-foreground cursor-not-allowed" 
          : "bg-accent hover:opacity-90 text-accent-foreground"
      }`}
      aria-label={`Comprar ${productName}`}
    >
      Comprar agora
    </button>
  );
}