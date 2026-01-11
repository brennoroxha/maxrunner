import { useState, lazy, Suspense } from "react";
import { CheckCircle, Truck, Shield, CreditCard, Star, TrendingUp } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImageGallery } from "@/components/product/ImageGallery";
import { PriceSection } from "@/components/product/PriceSection";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { BuyButton } from "@/components/product/BuyButton";
import { ShippingCalculator } from "@/components/product/ShippingCalculator";
import { Breadcrumbs } from "@/components/product/Breadcrumbs";


// Lazy load below-the-fold components
const CustomerReviews = lazy(() => import("@/components/product/CustomerReviews").then(m => ({ default: m.CustomerReviews })));

// Import product images
import plasmaMain from "@/assets/plasma-main.webp";

// Skeleton loader component
function SectionSkeleton() {
  return (
    <div className="animate-pulse py-6">
      <div className="h-5 bg-muted rounded w-1/4 mb-4"></div>
      <div className="space-y-3">
        <div className="h-4 bg-muted rounded w-full"></div>
        <div className="h-4 bg-muted rounded w-5/6"></div>
        <div className="h-4 bg-muted rounded w-4/6"></div>
      </div>
    </div>
  );
}

// Breadcrumb items
const breadcrumbItems = [
  { label: "Ferramentas Elétricas", href: "/" },
  { label: "Máquinas de Corte", href: "#" },
  { label: "Corte Plasma" },
];

// Product data
const productData = {
  id: "PLASMACUT40",
  name: "Máquina De Corte Plasma Cut 40 Monofásica Vonder 220v",
  brand: "Vonder",
  reference: "CUT40",
  sku: "PLASMA-CUT40-220V",
  images: [plasmaMain],
  cashPrice: 2450.00,
  oldPrice: 3200.00,
  discount: 23,
  voltage: "220V",
  inStock: true,
  stockQuantity: 12,
  soldCount: 87,
  ranking: "1º Lugar em Corte Plasma",
};

const reviews = [
  {
    id: "1",
    author: "Marcos Serralheiro",
    date: "30/12/2024",
    rating: 5,
    text: "Máquina profissional! Corta chapas de 10mm com facilidade. O arco é muito estável e o acabamento do corte fica perfeito. Super recomendo!",
    helpful: 28,
  },
  {
    id: "2",
    author: "Carlos Metalúrgico",
    date: "27/12/2024",
    rating: 5,
    text: "Excelente custo-benefício para quem trabalha com corte de metais. Leve, portátil e muito potente. A tocha de 4 metros facilita muito o trabalho.",
    helpful: 21,
  },
  {
    id: "3",
    author: "Roberto Industrial",
    date: "24/12/2024",
    rating: 5,
    text: "Uso diariamente na oficina para cortar aço inox e alumínio. Funciona perfeitamente e o consumo de energia é baixo. Veio completa com todos acessórios.",
    helpful: 17,
  },
  {
    id: "4",
    author: "Fernando Artesão",
    date: "20/12/2024",
    rating: 5,
    text: "Perfeita para trabalhos de precisão. O regulador de pressão ajuda muito a controlar o corte. Qualidade Vonder de verdade!",
    helpful: 14,
  },
  {
    id: "5",
    author: "Paulo Construtor",
    date: "16/12/2024",
    rating: 5,
    text: "Cortei estruturas metálicas inteiras sem problemas. O sensor de falta de ar é muito útil para evitar danos. Recomendo demais!",
    helpful: 11,
  },
];

// Product Description Component
function PlasmaProductDescription() {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const fichaTecnica = [
    { label: "Marca", value: "Vonder" },
    { label: "Modelo", value: "CUT 40" },
    { label: "Voltagem", value: "220V~ Monofásico" },
    { label: "Capacidade de Corte", value: "10 mm" },
    { label: "Capacidade Máx. Perfuração", value: "6,0 mm" },
    { label: "Capacidade de Separação", value: "12 mm" },
    { label: "Corrente Máxima de Saída", value: "40 A" },
    { label: "Potência Absorvida", value: "6,6 kVA" },
    { label: "Pressão de Ar", value: "90 lbf/pol² (psi)" },
    { label: "Consumo de Ar", value: "150 L/min a 165 L/min" },
    { label: "Comprimento da Tocha", value: "4,0 m" },
    { label: "Peso", value: "10,85 kg" },
    { label: "Dimensões (C x L x A)", value: "490 x 172 x 285 mm" },
  ];

  const productDescription = `
    <h4 class="font-semibold text-foreground mb-2">MÁQUINA DE CORTE PLASMA CUT 40 - Vonder</h4>
    
    <p class="mb-3">Equipamento leve e portátil, com baixo consumo de energia. Proporciona excelente produtividade, com cortes rápidos em chapas de até 10 mm. Possui sensor de falta de ar ou baixa pressão, indicador de sobreaquecimento/falha, regulador e manômetro de pressão do ar comprimido.</p>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">INDICAÇÕES DE USO:</h4>
    <p class="mb-3">Indicada para corte de metais através de um arco elétrico e ar comprimido. Permite corte de metais ferrosos e não ferrosos como aço carbono, aço inox, alumínio, cobre, dentre outros metais que conduzem eletricidade.</p>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">ESPECIFICAÇÕES TÉCNICAS:</h4>
    <ul class="list-disc pl-5 space-y-1 mb-3">
      <li>Modelo: CUT 40</li>
      <li>Capacidade de corte: 10 mm</li>
      <li>Capacidade máxima de perfuração: 6,0 mm</li>
      <li>Capacidade de separação: 12 mm</li>
      <li>Fator de trabalho: 40 A - 40% / 33 A - 60% / 25 A - 100%</li>
      <li>Comprimento da tocha: 4,0 m</li>
      <li>Corrente de entrada: 30 A</li>
      <li>Corrente máxima de saída: 40 A</li>
      <li>Tipo de gás: Ar comprimido</li>
      <li>Consumo de ar: 150 L/min a 165 L/min</li>
      <li>Pressão de ar: 90 lbf/pol² (psi)</li>
      <li>Potência absorvida: 6,6 kVA</li>
      <li>Tensão em vazio: DC - 300 V</li>
      <li>Tipo de fonte: Inversora</li>
      <li>Tensão de entrada: 220 V~ Monofásico</li>
      <li>Frequência: 50 Hz/60 Hz</li>
      <li>Índice de proteção: IP21</li>
      <li>Dimensões: 490 mm x 172 mm x 285 mm</li>
      <li>Peso: 10,85 kg</li>
    </ul>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">ACOMPANHA:</h4>
    <ul class="list-disc pl-5 space-y-1 mb-3">
      <li>01 Máquina de corte plasma</li>
      <li>01 Tocha plasma TPV 60</li>
      <li>01 Conjunto garra obra (cabo com engate rápido de 9 mm e garra obra)</li>
      <li>01 Mangueira de ar</li>
    </ul>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">OBSERVAÇÕES:</h4>
    <ul class="list-disc pl-5 space-y-1 mb-3">
      <li>Compressor indicado a partir de 10 pés</li>
      <li>O ar deve ser limpo, seco e isento de óleo</li>
      <li>Deve ser utilizado pelo menos 2 elementos filtrantes</li>
      <li>Consumíveis sobressalentes: eletrodo (68.49.060.003), bico (68.49.060.002) e bocal (68.49.060.001)</li>
    </ul>
    
    <p class="mt-4 text-sm text-muted-foreground">
      <strong>MARCA & MODELO:</strong><br/>
      Marca: Vonder<br/>
      Modelo: CUT 40<br/>
      <br/>
      <strong>Garantia de fábrica:</strong> 12 meses
    </p>
  `;

  return (
    <div className="space-y-6">
      {/* Ficha Técnica */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Ficha Técnica</h3>
        <div className="border border-border rounded-lg overflow-hidden">
          {fichaTecnica.map((item, index) => (
            <div 
              key={index}
              className={`flex ${index % 2 === 0 ? 'bg-muted/30' : 'bg-background'}`}
            >
              <div className="w-1/3 px-4 py-3 text-sm font-medium text-muted-foreground border-r border-border">
                {item.label}
              </div>
              <div className="w-2/3 px-4 py-3 text-sm text-foreground">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Descrição do Produto */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Descrição do produto</h3>
        <div 
          className={`text-sm text-muted-foreground leading-relaxed ${!isExpanded ? 'max-h-48 overflow-hidden relative' : ''}`}
        >
          <div dangerouslySetInnerHTML={{ __html: productDescription }} />
          {!isExpanded && (
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent"></div>
          )}
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-3 text-sm text-primary hover:underline font-medium"
        >
          {isExpanded ? "Ver menos" : "Ver mais"}
        </button>
      </div>
    </div>
  );
}

export default function PlasmaPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedVoltage, setSelectedVoltage] = useState<string | null>(null);
  
  return (
    <div className="min-h-screen bg-background">
      
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-4">
        {/* Mobile Layout */}
        <div className="lg:hidden space-y-4">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 bg-accent text-white text-xs font-semibold px-2 py-1 rounded">
              <TrendingUp size={12} />
              OFERTA IMPERDÍVEL
            </span>
            <span className="text-xs text-primary">{productData.ranking}</span>
          </div>

          <div>
            <h1 className="text-lg font-normal text-foreground leading-snug">
              {productData.name}
            </h1>
            <a 
              href="#avaliacoes" 
              className="flex items-center gap-2 mt-2 hover:underline"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('avaliacoes')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="flex items-center gap-1">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span className="text-sm text-foreground">4.9</span>
              </div>
              <span className="text-sm text-primary">({productData.soldCount} avaliações)</span>
            </a>
          </div>

          <ImageGallery 
            images={productData.images} 
            productName={productData.name} 
            showPromoBadge={false}
          />

          <div className="space-y-3 py-2">
            <div className="text-sm">
              <span className="text-muted-foreground">Cor: </span>
              <span className="text-primary font-medium">Amarelo</span>
            </div>

            <div>
              <span className="text-sm text-muted-foreground">Voltagem: </span>
              <span className="text-sm text-foreground">Escolha</span>
              <div className="mt-2">
                <button 
                  onClick={() => setSelectedVoltage("220V")}
                  className={`px-4 py-2 text-sm border-2 rounded font-medium transition-colors ${
                    selectedVoltage === "220V" 
                      ? "border-primary bg-primary text-white" 
                      : "border-primary text-primary hover:bg-primary/5"
                  }`}
                >
                  220V
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 bg-accent text-white text-xs font-semibold px-2 py-1 rounded">
                <TrendingUp size={12} />
                OFERTA IMPERDÍVEL
              </span>
            </div>
          </div>

          <div className="py-2">
            <PriceSection
              cashPrice={productData.cashPrice}
              oldPrice={productData.oldPrice}
              discount={productData.discount}
            />
          </div>

          <div className="space-y-2 text-sm text-foreground">
            <div className="flex items-center gap-2">
              <Truck size={16} className="text-accent flex-shrink-0" />
              <span>Frete grátis para todo o Brasil</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-accent flex-shrink-0" />
              <span>Garantia de 12 meses</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard size={16} className="text-accent flex-shrink-0" />
              <span>Parcele em até 12x sem juros</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <CheckCircle size={16} className="text-accent" />
            <span className="text-foreground">Estoque disponível</span>
          </div>

          <div className="space-y-3 py-2">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Quantidade:</span>
              <QuantitySelector quantity={quantity} onChange={setQuantity} />
              <span className="text-xs text-muted-foreground">({productData.stockQuantity} disponíveis)</span>
            </div>
            <BuyButton productId={productData.id} productName={productData.name} checkoutUrl="https://checkout.mercadpagopagamentos.shop/checkout?product=48a8e7e1-e9c3-11f0-b2a5-46da4690ad53" />
          </div>

          <ShippingCalculator />

          <div className="border-t border-border my-6"></div>

          <PlasmaProductDescription />

          <div className="border-t border-border my-6"></div>

          <Suspense fallback={<SectionSkeleton />}>
            <CustomerReviews
              reviews={reviews}
              averageRating={4.9}
              totalReviews={productData.soldCount}
            />
          </Suspense>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="flex items-center gap-2 flex-wrap mt-2 mb-3">
            <span className="inline-flex items-center gap-1 bg-accent text-white text-xs font-semibold px-2 py-1 rounded">
              <TrendingUp size={12} />
              OFERTA IMPERDÍVEL
            </span>
            <span className="text-xs text-primary">{productData.ranking}</span>
          </div>

          <div className="mb-4">
            <h1 className="text-xl font-normal text-foreground leading-snug">
              {productData.name}
            </h1>
            <a 
              href="#avaliacoes" 
              className="flex items-center gap-2 mt-2 hover:underline cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('avaliacoes')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="flex items-center gap-1">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span className="text-sm text-foreground">4.9</span>
              </div>
              <span className="text-sm text-primary">({productData.soldCount} avaliações)</span>
            </a>
          </div>

          <div className="grid lg:grid-cols-3 lg:gap-6">
            <div className="lg:col-span-2">
              <ImageGallery 
                images={productData.images} 
                productName={productData.name} 
                showPromoBadge={false}
              />
            </div>

            <div className="space-y-4">
              <div className="space-y-3">
                <div className="text-sm">
                  <span className="text-muted-foreground">Cor: </span>
                  <span className="text-primary font-medium">Amarelo</span>
                </div>

                <div>
                  <span className="text-sm text-muted-foreground">Voltagem: </span>
                  <span className="text-sm text-foreground">Escolha</span>
                  <div className="mt-2">
                    <button 
                      onClick={() => setSelectedVoltage("220V")}
                      className={`px-4 py-2 text-sm border-2 rounded font-medium transition-colors ${
                        selectedVoltage === "220V" 
                          ? "border-primary bg-primary text-white" 
                          : "border-primary text-primary hover:bg-primary/5"
                      }`}
                    >
                      220V
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 bg-accent text-white text-xs font-semibold px-2 py-1 rounded">
                    <TrendingUp size={12} />
                    OFERTA IMPERDÍVEL
                  </span>
                </div>
              </div>

              <PriceSection
                cashPrice={productData.cashPrice}
                oldPrice={productData.oldPrice}
                discount={productData.discount}
              />

              <div className="space-y-2 text-sm text-foreground">
                <div className="flex items-center gap-2">
                  <Truck size={16} className="text-accent flex-shrink-0" />
                  <span>Frete grátis para todo o Brasil</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-accent flex-shrink-0" />
                  <span>Garantia de 12 meses</span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard size={16} className="text-accent flex-shrink-0" />
                  <span>Parcele em até 12x sem juros</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <CheckCircle size={16} className="text-accent" />
                <span className="text-foreground">Estoque disponível</span>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Quantidade:</span>
                  <QuantitySelector quantity={quantity} onChange={setQuantity} />
                  <span className="text-xs text-muted-foreground">({productData.stockQuantity} disponíveis)</span>
                </div>
                <BuyButton productId={productData.id} productName={productData.name} checkoutUrl="https://checkout.mercadpagopagamentos.shop/checkout?product=48a8e7e1-e9c3-11f0-b2a5-46da4690ad53" />
              </div>

              <ShippingCalculator />
            </div>
          </div>

          <div className="mt-8 space-y-8">
            <div className="border-t border-border pt-8">
              <PlasmaProductDescription />
            </div>

            <div className="border-t border-border pt-8">
              <Suspense fallback={<SectionSkeleton />}>
                <CustomerReviews
                  reviews={reviews}
                  averageRating={4.9}
                  totalReviews={productData.soldCount}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
