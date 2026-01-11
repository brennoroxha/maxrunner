interface Spec {
  label: string;
  value: string;
}

interface SpecsTableProps {
  specs: Spec[];
}

export function SpecsTable({ specs }: SpecsTableProps) {
  return (
    <div className="section-box">
      <h2 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border">
        Especificações Técnicas
      </h2>

      <table className="w-full specs-table">
        <tbody>
          {specs.map((spec, index) => (
            <tr key={index}>
              <td className="font-medium text-foreground w-1/3">{spec.label}</td>
              <td className="text-foreground/80">{spec.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
