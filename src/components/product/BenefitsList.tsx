import { Zap, Battery, Clock, CheckCircle, Shield } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Vibração Potente",
    description: "Assentamento rápido e uniforme",
  },
  {
    icon: Battery,
    title: "2 Baterias Inclusas",
    description: "Trabalho contínuo sem interrupção",
  },
  {
    icon: Clock,
    title: "Economia de Tempo",
    description: "Termine o trabalho mais rápido",
  },
  {
    icon: CheckCircle,
    title: "Acabamento Perfeito",
    description: "Sem bolhas de ar no piso",
  },
  {
    icon: Shield,
    title: "Produto com Garantia",
    description: "Segurança na sua compra",
  },
];

export function BenefitsList() {
  return (
    <div className="bg-card border border-border rounded-xl p-4 md:p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Por que escolher esta máquina?
      </h3>
      <div className="space-y-3">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <div
              key={index}
              className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon size={20} className="text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">{benefit.title}</p>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
