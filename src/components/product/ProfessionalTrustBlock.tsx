import { Wrench, Target, Construction } from "lucide-react";

export function ProfessionalTrustBlock() {
  return (
    <div className="bg-secondary/50 border border-border rounded-xl p-4 space-y-3">
      <div className="flex items-center gap-3">
        <Construction size={18} className="text-primary flex-shrink-0" />
        <span className="text-sm text-foreground">Produto indicado para uso profissional</span>
      </div>
      <div className="flex items-center gap-3">
        <Wrench size={18} className="text-primary flex-shrink-0" />
        <span className="text-sm text-foreground">Ferramenta prática para obras e reformas</span>
      </div>
      <div className="flex items-center gap-3">
        <Target size={18} className="text-primary flex-shrink-0" />
        <span className="text-sm text-foreground">Mais controle e precisão no assentamento</span>
      </div>
    </div>
  );
}
