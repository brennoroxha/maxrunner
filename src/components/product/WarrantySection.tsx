import { Shield, FileText } from "lucide-react";

interface WarrantySectionProps {
  warrantyPeriod: string;
  brand: string;
}

export function WarrantySection({ warrantyPeriod, brand }: WarrantySectionProps) {
  return (
    <div className="section-box">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border">
        <Shield size={20} className="text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Garantia e Segurança</h2>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-3 p-3 bg-accent/10 rounded-lg">
          <Shield size={20} className="text-accent flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-foreground">Garantia de {warrantyPeriod}</p>
            <p className="text-sm text-muted-foreground">
              Garantia contra defeitos de fabricação oferecida pelo fabricante {brand}.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
          <FileText size={20} className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-foreground">Nota Fiscal</p>
            <p className="text-sm text-muted-foreground">
              Todos os produtos são enviados com nota fiscal eletrônica.
            </p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          A garantia não cobre desgaste natural, mau uso, ou danos causados por acidentes.
          Para acionar a garantia, entre em contato com nossa central de atendimento.
        </p>
      </div>
    </div>
  );
}
