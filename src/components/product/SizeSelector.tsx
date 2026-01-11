import { useState, useRef, useCallback } from "react";
import { ChevronDown } from "lucide-react";
import { useClickOutside } from "@/hooks/useClickOutside";

interface SizeSelectorProps {
  sizes: number[];
  selectedSize: number | null;
  onSelectSize: (size: number) => void;
}

export function SizeSelector({ 
  sizes,
  selectedSize, 
  onSelectSize 
}: SizeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => setIsOpen(false), []);
  useClickOutside(dropdownRef, handleClose, isOpen);

  const handleSelect = useCallback((size: number) => {
    onSelectSize(size);
    setIsOpen(false);
  }, [onSelectSize]);

  const toggleOpen = useCallback(() => setIsOpen(prev => !prev), []);

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="mb-1.5">
        <span className="text-xs text-muted-foreground">Tamanho</span>
      </div>
      
      {/* Dropdown Trigger */}
      <button
        onClick={toggleOpen}
        className="w-full flex items-center justify-between px-3 py-2.5 bg-background border border-border rounded-xl text-sm text-foreground hover:border-primary/50 transition-colors"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={selectedSize ? "font-medium" : "text-muted-foreground"}>
          {selectedSize ? `Tamanho ${selectedSize}` : "Selecione o tamanho"}
        </span>
        <ChevronDown 
          size={16} 
          className={`text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} 
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div 
          className="absolute z-50 w-full mt-1 bg-background border border-border rounded-xl shadow-lg overflow-hidden"
          role="listbox"
        >
          <div className="max-h-48 overflow-y-auto">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => handleSelect(size)}
                className={`w-full px-3 py-2 text-left text-sm transition-colors ${
                  selectedSize === size
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-foreground hover:bg-muted"
                }`}
                type="button"
                role="option"
                aria-selected={selectedSize === size}
              >
                Tamanho {size}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
