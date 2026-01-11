import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface ProductDescriptionProps {
  description: string;
  reference: string;
  brand: string;
}

// Dados da ficha técnica
const fichaTecnica = [
  { label: "Garantia", value: "90 dias" },
  { label: "Capacidade do mandril", value: '3/8" (10 mm)' },
  { label: "Velocidade", value: "0-400 / 0-1400 RPM" },
  { label: "Torque", value: "17+1 níveis (32Nm máx)" },
  { label: "Bateria", value: "1.300 mAh (x2 unidades)" },
  { label: "Tensão", value: "Bivolt automático" },
  { label: "Peso", value: "1,25 kg" },
  { label: "Dimensões do produto", value: "20 x 8 x 20 cm" },
  { label: "Marca", value: "XR" },
  { label: "Modelo", value: "XR-48V" },
];

export function ProductDescription({ description, reference, brand }: ProductDescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="space-y-8">
      {/* Ficha Técnica */}
      <div className="bg-muted/30 rounded-lg p-4 md:p-6">
        <h2 className="text-lg font-medium text-foreground mb-1">
          Ficha Técnica
        </h2>
        <div className="w-12 h-0.5 bg-primary mb-4"></div>

        <div className="border border-border rounded overflow-hidden">
          {fichaTecnica.map((item, index) => (
            <div
              key={item.label}
              className={`flex ${index % 2 === 0 ? 'bg-white' : 'bg-muted/50'}`}
            >
              <div className="w-2/5 md:w-1/3 px-3 py-2.5 text-sm font-medium text-foreground border-r border-border">
                {item.label}
              </div>
              <div className="flex-1 px-3 py-2.5 text-sm text-muted-foreground">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Descrição */}
      <div>
        <h2 className="text-lg font-medium text-foreground mb-4">
          Descrição do produto
        </h2>

        <div
          className={`prose-marketplace overflow-hidden transition-all duration-300 ${
            isExpanded ? 'max-h-none' : 'max-h-80'
          }`}
          style={{ position: 'relative' }}
        >
          <div dangerouslySetInnerHTML={{ __html: description }} />

          <div className="mt-6 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-medium">Ref.:</span> {reference}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              <span className="text-foreground font-medium">Marca:</span>{" "}
              <span className="text-primary">{brand}</span>
            </p>
            <p className="text-xs text-muted-foreground mt-4">
              *Imagens meramente ilustrativas. Todas as informações divulgadas são de responsabilidade do Fabricante/Fornecedor.
            </p>
          </div>

          {!isExpanded && (
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent pointer-events-none" />
          )}
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 text-primary text-sm font-medium hover:underline flex items-center gap-1"
        >
          {isExpanded ? (
            <>
              Ver menos <ChevronUp size={16} />
            </>
          ) : (
            <>
              Ver descrição completa <ChevronDown size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
