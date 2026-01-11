import { useState } from "react";
import { Truck } from "lucide-react";

export function ShippingCalculator() {
  const [cep, setCep] = useState("");
  const [shippingResult, setShippingResult] = useState<{
    free: boolean;
    days: number;
  } | null>(null);

  const calculateShipping = () => {
    if (cep.length >= 8) {
      setShippingResult({
        free: true,
        days: Math.floor(Math.random() * 5) + 3,
      });
    }
  };

  return (
    <div className="py-4 border-t border-border">
      <div className="flex items-center gap-2 mb-3">
        <Truck size={16} className="text-accent" />
        <span className="text-sm font-medium text-foreground">Calcular frete e prazo</span>
      </div>
      
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="CEP"
          value={cep}
          onChange={(e) => setCep(e.target.value.replace(/\D/g, "").slice(0, 8))}
          className="flex-1 px-3 py-2 border border-border rounded-md text-sm focus:outline-none focus:border-primary bg-background"
          maxLength={8}
        />
        <button 
          onClick={calculateShipping}
          className="px-4 py-2 text-primary text-sm font-medium hover:underline"
        >
          Calcular
        </button>
      </div>

      {shippingResult && (
        <div className="mt-3 p-3 bg-accent/5 rounded-md">
          <div className="flex items-center gap-2">
            <Truck size={14} className="text-accent" />
            <span className="text-sm text-accent font-medium">
              Frete grátis
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Chega em {shippingResult.days} a {shippingResult.days + 2} dias úteis
          </p>
        </div>
      )}

      <a 
        href="https://buscacepinter.correios.com.br/app/endereco/index.php"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-primary hover:underline mt-2 inline-block"
      >
        Não sei meu CEP
      </a>
    </div>
  );
}
