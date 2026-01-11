import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

// Dados da ficha técnica
const fichaTecnica = [
  { label: "Garantia", value: "90 dias" },
  { label: "Marca", value: "The Black Tools" },
  { label: "Linha", value: "TBLV" },
  { label: "Modelo", value: "TBLV175" },
  { label: "Cor", value: "Amarelo" },
  { label: "Potência", value: "1.500 W (1,5 kW)" },
  { label: "Frequência", value: "50 Hz / 60 Hz" },
  { label: "Pressão máxima", value: "120,66 bar (1750 PSI)" },
  { label: "Fluxo de água", value: "6,5 l/min" },
  { label: "Fluxo nominal", value: "5,5 l/min" },
  { label: "Comprimento da mangueira", value: "5 metros" },
  { label: "Temperatura máxima da água", value: "50°C" },
  { label: "Material da bomba", value: "Axial com cabeçote metálico" },
  { label: "Material dos pistões", value: "Aço INOX" },
  { label: "Tipo de alimentação", value: "Corrente elétrica" },
  { label: "Usos recomendados", value: "Profissional, Doméstico" },
  { label: "Com rodas", value: "Sim" },
  { label: "Com filtro de água", value: "Sim" },
  { label: "Com autostop", value: "Sim" },
  { label: "É portátil", value: "Sim" },
];

const productDescription = `
<h3>LAVADORA DE ALTA PRESSÃO 1500W - THE BLACK TOOLS</h3>

<p>A lavadora de alta pressão The Black Tools TBLV175 é uma solução poderosa e econômica para limpezas no dia a dia. Compacta e portátil, ideal para lavar calçadas, bicicletas, motos, carros e paredes. Com uma economia de até 80% de água em relação a mangueiras convencionais.</p>

<p>Equipada com bomba axial, cabeçote metálico, pistões de aço inox e sistema stop total, que interrompe o fluxo de água e energia ao soltar o gatilho, poupando energia e prolongando a vida útil do motor. Conta com mangueira de 5 metros, alça para transporte e trava de segurança na pistola. O engate rápido permite montagem e desmontagem sem ferramentas, oferecendo agilidade e segurança.</p>

<h4>VANTAGENS:</h4>
<ul>
  <li><strong>Rápida Instalação:</strong> Engate rápido que facilita a montagem e desmontagem sem ferramentas</li>
  <li><strong>Durabilidade:</strong> Bomba axial com cabeçote metálico e pistões de aço inox para maior vida útil</li>
  <li><strong>Facilidade de Uso:</strong> Sistema Stop Total que interrompe o fluxo de água ao soltar o gatilho</li>
  <li><strong>Economia de Água:</strong> Reduz o consumo em até 80% comparado com mangueiras comuns</li>
  <li><strong>Segurança Reforçada:</strong> Trava de segurança na pistola para evitar acionamento acidental</li>
  <li><strong>Eficiência e Sustentabilidade:</strong> Economiza energia e aumenta a durabilidade do motor</li>
  <li><strong>Portátil e Prática:</strong> Design compacto e leve, com alça para facilitar o transporte</li>
  <li><strong>Potência de Limpeza:</strong> Equipamento com 1500W e pressão de até 1750 PSI</li>
</ul>

<h4>FICHA TÉCNICA:</h4>
<ul>
  <li><strong>Pressão máxima de entrada da água:</strong> 1,2 MPa</li>
  <li><strong>Temperatura máxima da água:</strong> 50°C</li>
  <li><strong>Pressão máxima permitida:</strong> 12 MPa</li>
  <li><strong>Fluxo nominal:</strong> 5,5 l/min</li>
  <li><strong>Fluxo máximo:</strong> 6,5 l/min</li>
  <li><strong>Pressão nominal:</strong> 8 MPa</li>
  <li><strong>Frequência:</strong> 50-60Hz</li>
  <li><strong>Potência:</strong> 1500W</li>
</ul>

<h4>CONTEÚDO DA EMBALAGEM:</h4>
<ul>
  <li>01 Lavadora de Alta Pressão</li>
  <li>01 Mangueira de 5 metros</li>
  <li>01 Recipiente para sabão</li>
  <li>01 Manual de Instruções</li>
  <li>01 Conector rápido</li>
  <li>01 Parafuso</li>
</ul>

<h4>APLICAÇÕES:</h4>
<ul>
  <li>Lavar carros, motos e bicicletas</li>
  <li>Limpar calçadas, quintais e pisos</li>
  <li>Lavar paredes e fachadas</li>
  <li>Limpar móveis de jardim</li>
  <li>Higienizar portões e cercas</li>
</ul>

<p><strong>Marca:</strong> The Black Tools</p>
<p><strong>Modelo:</strong> TBLV175</p>
<p><strong>Garantia de fábrica:</strong> 90 dias</p>
`;

export default function LavadoraProductDescription() {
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
              <span className="text-foreground font-medium">Ref.:</span> TBLV175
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
