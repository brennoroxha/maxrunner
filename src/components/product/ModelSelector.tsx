import { useState, useRef, useCallback, useMemo } from "react";
import { ChevronDown } from "lucide-react";
import { useClickOutside } from "@/hooks/useClickOutside";

export interface ModelOption {
  id: string;
  name: string;
  thumbnail: string;
  images: string[];
}

interface ModelSelectorProps {
  models: ModelOption[];
  selectedModel: string;
  onSelectModel: (modelId: string) => void;
}

export function ModelSelector({ 
  models,
  selectedModel, 
  onSelectModel 
}: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentModel = useMemo(
    () => models.find(m => m.id === selectedModel),
    [models, selectedModel]
  );

  const handleClose = useCallback(() => setIsOpen(false), []);
  useClickOutside(dropdownRef, handleClose, isOpen);

  const handleSelect = useCallback((modelId: string) => {
    onSelectModel(modelId);
    setIsOpen(false);
  }, [onSelectModel]);

  const toggleOpen = useCallback(() => setIsOpen(prev => !prev), []);

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="mb-1.5">
        <span className="text-xs text-muted-foreground">Modelo</span>
      </div>
      
      {/* Dropdown Trigger */}
      <button
        onClick={toggleOpen}
        className="w-full flex items-center justify-between px-3 py-2.5 bg-background border border-border rounded-xl text-sm text-foreground hover:border-primary/50 transition-colors"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          {currentModel && (
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-border">
              <img 
                src={currentModel.thumbnail} 
                alt={currentModel.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <span className={currentModel ? "font-medium" : "text-muted-foreground"}>
            {currentModel ? currentModel.name : "Selecione o modelo"}
          </span>
        </div>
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
          <div className="max-h-64 overflow-y-auto">
            {models.map((model) => (
              <button
                key={model.id}
                onClick={() => handleSelect(model.id)}
                className={`w-full px-3 py-2.5 flex items-center gap-3 text-left text-sm transition-colors ${
                  selectedModel === model.id
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-foreground hover:bg-muted"
                }`}
                type="button"
                role="option"
                aria-selected={selectedModel === model.id}
              >
                <div className={`w-10 h-10 rounded-lg overflow-hidden border-2 ${
                  selectedModel === model.id ? "border-primary-foreground" : "border-border"
                }`}>
                  <img 
                    src={model.thumbnail} 
                    alt={model.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span>{model.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
