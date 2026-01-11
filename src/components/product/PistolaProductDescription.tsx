import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

// Dados da ficha técnica
const fichaTecnica = [
  { label: "Garantia", value: "6 meses" },
  { label: "Marca", value: "The Black Tools" },
  { label: "Modelo", value: "TPP21A" },
  { label: "Cor", value: "Amarelo" },
  { label: "Potência", value: "500 W" },
  { label: "Tipo de pistola", value: "Sucção" },
  { label: "Volume do tanque", value: "1 L" },
  { label: "Bateria", value: "21V 2.000mAh (íon de lítio)" },
  { label: "Velocidade de pulverização", value: "150 cc/min" },
  { label: "Volume de pulverização", value: "700 ml/min" },
  { label: "Distância de pulverização", value: "300 mm" },
  { label: "Tamanhos dos Bicos", value: "1.0mm, 1.5mm, 2.0mm e 2.5mm" },
  { label: "Tipos de pintura aceitos", value: "Solventes, Tinner, Tinta Base de agua, Tinta a base de solvente, Tinta automotiva, Todos os tipos de tintas, Verniz" },
];

const productDescription = `
<h3>PISTOLA DE PINTURA PULVERIZADOR A BATERIA 21V TPP21A - The Black Tools</h3>

<h4>DESCRIÇÃO:</h4>
<p>A pistola de pintura TPP21A da The Black Tools entrega acabamento profissional com praticidade sem fio. Com bateria de 21V (2.000mAh), reservatório de 1.000ml e potência de 500W, pulveriza de forma uniforme em móveis, armários, cercas, paredes, portas e até cadeiras de jardim. Possui controle de fluxo para ajustar a saída de tinta e bicos de diferentes diâmetros para se adaptar ao tipo de material e viscosidade.</p>

<h4>VANTAGENS:</h4>
<ul>
  <li>Acabamento uniforme com distância ideal de pulverização (300 mm)</li>
  <li>Reservatório grande de 1.000 ml: menos paradas para reabastecer</li>
  <li>Operação sem fio: mobilidade total para pintar onde precisar</li>
  <li>Alto rendimento: volume de pulverização de até 700 ml/min</li>
  <li>Controle de fluxo: ajuste fino da vazão pelo botão regulador</li>
  <li>Carregador bivolt para recarga em qualquer tomada</li>
  <li>5 bicos inclusos para vários materiais</li>
</ul>

<h4>ESPECIFICAÇÕES:</h4>
<ul>
  <li><strong>Tamanhos dos Bicos:</strong> 1.0mm, 1.5mm, 2.0mm e 2.5mm</li>
  <li><strong>Velocidade de pulverização:</strong> 150 cc/min</li>
  <li><strong>Volume de pulverização:</strong> 700 ml/min</li>
  <li><strong>Bateria:</strong> 21V 2.000mAh (íon de lítio)</li>
  <li><strong>Distância de pulverização:</strong> 300 mm</li>
  <li><strong>Reservatório:</strong> 1.000 ml</li>
  <li><strong>Potência:</strong> 500W</li>
</ul>

<h4>APLICAÇÕES:</h4>
<ul>
  <li>Aplicação de pesticidas para controle de pragas e Pintura e coloração</li>
  <li>Pulverização de desinfetante</li>
  <li>Pulverização de detergentes</li>
  <li>Irrigação e rega de plantas</li>
</ul>

<h4>ITENS INCLUSOS:</h4>
<ul>
  <li>01 Pistola de pintura/pulverizador a bateria TPP21A</li>
  <li>01 Bateria 21V 2Ah (íon de lítio)</li>
  <li>01 Agulha Desentupidora</li>
  <li>05 Bicos de pulverização</li>
  <li>01 Copo de viscosidade</li>
  <li>01 Agulha de limpeza</li>
  <li>04 Aneis de Vedação</li>
  <li>01 Carregador bivolt</li>
  <li>01 Coador de tinta</li>
</ul>

<h4>OBSERVAÇÕES:</h4>
<ul>
  <li>Utilize tintas compatíveis para pulverizador e siga a diluição recomendada</li>
  <li>Limpe o equipamento após o uso para preservar a vida útil</li>
  <li>Use EPIs (máscara, óculos e luvas) durante a aplicação</li>
  <li>Faça testes em área pequena para ajustar vazão e bico</li>
</ul>

<hr style="margin: 24px 0; border: none; border-top: 1px solid #e5e5e5;" />

<h4>+ 1 Par de Luvas de Proteção</h4>
<p>Luvas de proteção leve tricotada confeccionada em 2 fios de algodão na cor preta. Pigmento na palma em PVC confere maior aderência em atividades com objetos secos e lisos. Punho com acabamento em elastâno e costuras Overlock. Antiderrapante na palma. Proteção para serviços gerais. Formato anatômico com redução da fadiga muscular.</p>

<p><strong>Indicação da Proteção:</strong> Riscos mecânicos – proteção contra agentes abrasivos e escoriantes, objetos cortantes e perfurantes.</p>

<hr style="margin: 24px 0; border: none; border-top: 1px solid #e5e5e5;" />

<h4>+ MÁSCARA RESPIRATÓRIA DESCARTÁVEL PFF2 C/ VÁLVULA REF. PPR 08 – PROTEPLUS</h4>
<p>A Máscara Respiratória PFF2 com Válvula Proteplus foi desenvolvida para oferecer proteção eficiente das vias respiratórias contra poeiras, névoas e fumos não oleosos, garantindo conforto e segurança em ambientes profissionais e industriais.</p>

<p><strong>VANTAGENS:</strong></p>
<ul>
  <li>Eficiência de filtragem equivalente à PFF2 (N95), garantindo alto nível de proteção</li>
  <li>Válvula de exalação que facilita a respiração e reduz a umidade interna</li>
  <li>Design anatômico com elásticos de fixação e clipe nasal ajustável</li>
  <li>Produzida em material leve, higiênico e resistente</li>
  <li>Descartável e de uso individual</li>
  <li>Confortável para uso prolongado</li>
</ul>

<p><strong>INDICAÇÕES DE USO:</strong></p>
<ul>
  <li>Ambientes com poeiras, névoas e partículas sólidas ou líquidas não oleosas</li>
  <li>Indústrias, construção civil, laboratórios, serralherias e ambientes com baixa ventilação</li>
  <li>Proteção contra agentes biológicos (gotículas respiratórias)</li>
</ul>

<p><strong>Garantia de fábrica: 6 meses</strong></p>
<p><strong>SKU:</strong> KIT25000_22463_24958</p>
<p><strong>Distribuído por:</strong> Ismafer Ferramentas</p>
`;

export default function PistolaProductDescription() {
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
          <div dangerouslySetInnerHTML={{ __html: productDescription }} />

          <div className="mt-6 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-medium">Ref.:</span> TPP21A
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              <span className="text-foreground font-medium">Marca:</span>{" "}
              <span className="text-primary">The Black Tools</span>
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
