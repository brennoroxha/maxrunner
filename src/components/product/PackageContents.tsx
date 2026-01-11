import { Package, Check } from "lucide-react";

interface PackageContentsProps {
  items: string[];
}

export function PackageContents({ items }: PackageContentsProps) {
  return (
    <div className="section-box">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border">
        <Package size={20} className="text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Conteúdo da Embalagem</h2>
      </div>

      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <Check size={16} className="text-accent flex-shrink-0" />
            <span className="text-foreground/80">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
