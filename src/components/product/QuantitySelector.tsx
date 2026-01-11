import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
}

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 99,
}: QuantitySelectorProps) {
  const decrease = () => {
    if (quantity > min) {
      onChange(quantity - 1);
    }
  };

  const increase = () => {
    if (quantity < max) {
      onChange(quantity + 1);
    }
  };

  return (
    <div className="flex items-center border border-border rounded-xl overflow-hidden bg-card shadow-sm">
      <button
        onClick={decrease}
        disabled={quantity <= min}
        className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-secondary hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        aria-label="Diminuir quantidade"
      >
        <Minus size={18} />
      </button>
      <input
        type="text"
        value={quantity}
        readOnly
        className="w-14 h-12 md:h-14 text-center border-0 bg-card focus:outline-none text-lg font-semibold text-foreground"
        aria-label="Quantidade"
      />
      <button
        onClick={increase}
        disabled={quantity >= max}
        className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-secondary hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        aria-label="Aumentar quantidade"
      >
        <Plus size={18} />
      </button>
    </div>
  );
}