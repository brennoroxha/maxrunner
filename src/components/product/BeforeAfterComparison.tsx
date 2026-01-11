import { X, Check } from "lucide-react";

export function BeforeAfterComparison() {
  return (
    <div className="bg-card border border-border rounded-xl p-4 md:p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
        Compare os métodos
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sem a parafusadeira */}
        <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 bg-destructive/20 rounded-full flex items-center justify-center">
              <X size={14} className="text-destructive" />
            </div>
            <span className="font-semibold text-foreground">Sem a parafusadeira</span>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <X size={14} className="text-destructive flex-shrink-0 mt-0.5" />
              <span>Esforço manual com chave de fenda</span>
            </li>
            <li className="flex items-start gap-2">
              <X size={14} className="text-destructive flex-shrink-0 mt-0.5" />
              <span>Limitação de materiais</span>
            </li>
            <li className="flex items-start gap-2">
              <X size={14} className="text-destructive flex-shrink-0 mt-0.5" />
              <span>Trabalho lento e cansativo</span>
            </li>
            <li className="flex items-start gap-2">
              <X size={14} className="text-destructive flex-shrink-0 mt-0.5" />
              <span>Acabamento irregular</span>
            </li>
          </ul>
        </div>

        {/* Com a parafusadeira 48V */}
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
              <Check size={14} className="text-accent" />
            </div>
            <span className="font-semibold text-foreground">Com a parafusadeira 48V</span>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Check size={14} className="text-accent flex-shrink-0 mt-0.5" />
              <span>Potência de 32Nm sem esforço</span>
            </li>
            <li className="flex items-start gap-2">
              <Check size={14} className="text-accent flex-shrink-0 mt-0.5" />
              <span>Fura madeira, metal e plástico</span>
            </li>
            <li className="flex items-start gap-2">
              <Check size={14} className="text-accent flex-shrink-0 mt-0.5" />
              <span>Trabalho rápido e profissional</span>
            </li>
            <li className="flex items-start gap-2">
              <Check size={14} className="text-accent flex-shrink-0 mt-0.5" />
              <span>2 baterias para uso contínuo</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
