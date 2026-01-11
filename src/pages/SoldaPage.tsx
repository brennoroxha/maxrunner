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
import soldaMain from "@/assets/solda-main.webp";
import solda2 from "@/assets/solda-2.webp";
import solda3 from "@/assets/solda-3.webp";
import solda4 from "@/assets/solda-4.webp";
import solda5 from "@/assets/solda-5.webp";
import solda6 from "@/assets/solda-6.webp";
import solda7 from "@/assets/solda-7.webp";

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
  { label: "Máquinas de Solda", href: "#" },
  { label: "Inversoras" },
];

// Product data
const productData = {
  id: "SOLDAMI150F",
  name: "Máquina De Solda Inversora Mini Mma Eletrodo Completa Amarelo 220v",
  brand: "The Black Tools",
  reference: "MI150F",
  sku: "SOLDA-MI150F-220V",
  images: [soldaMain, solda2, solda3, solda4, solda5, solda6, solda7],
  cashPrice: 298.90,
  oldPrice: 478.80,
  discount: 38,
  voltage: "220V",
  inStock: true,
  stockQuantity: 24,
  soldCount: 156,
  ranking: "1º Lugar em Máquinas de Solda",
};

const reviews = [
  {
    id: "1",
    author: "João Serralheiro",
    date: "28/12/2024",
    rating: 5,
    text: "Máquina excelente! Solda muito bem eletrodo 2.5mm e 3.25mm. O painel digital ajuda muito a controlar a amperagem. Super recomendo!",
    helpful: 23,
  },
  {
    id: "2",
    author: "Ricardo Metalúrgico",
    date: "25/12/2024",
    rating: 5,
    text: "Ótimo custo-benefício! Uso diariamente na oficina e não me decepcionou. Compacta, leve e potente. Veio com todos os acessórios.",
    helpful: 18,
  },
  {
    id: "3",
    author: "Paulo Construtor",
    date: "22/12/2024",
    rating: 5,
    text: "Produto sensacional! A escova de aço e a garra vieram de qualidade boa. Soldei estrutura metálica inteira sem problemas.",
    helpful: 14,
  },
  {
    id: "4",
    author: "Fernando Hobby",
    date: "18/12/2024",
    rating: 5,
    text: "Perfeita para quem está começando a soldar. Fácil de usar e o resultado fica profissional. O ciclo de trabalho de 60% é muito bom.",
    helpful: 11,
  },
  {
    id: "5",
    author: "Marcos Artesão",
    date: "15/12/2024",
    rating: 5,
    text: "Uso para fazer grades e portões. A máquina é muito estável e não perde corrente. Recomendo demais!",
    helpful: 9,
  },
];

// Product Description Component
function SoldaProductDescription() {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const fichaTecnica = [
    { label: "Marca", value: "The Black Tools" },
    { label: "Modelo", value: "MI150F" },
    { label: "Cor", value: "Amarelo" },
    { label: "Voltagem", value: "220V" },
    { label: "Amperagem Mínima", value: "20A" },
    { label: "Amperagem Máxima", value: "120A" },
    { label: "Potência", value: "4800W" },
    { label: "Processos de Solda", value: "MMA, TIG" },
    { label: "Ciclo de Trabalho", value: "60%" },
    { label: "Diâmetro Máximo do Eletrodo", value: "3,25mm" },
  ];

  const productDescription = `
    <h4 class="font-semibold text-foreground mb-2">MÁQUINA DE SOLDA INVERSORA MI150F - The Black Tools</h4>
    
    <p class="mb-3">A Máquina de Solda Inversora MI150F da The Black Tools é a solução ideal para profissionais e hobbistas que buscam qualidade e praticidade. Com painel digital para controle preciso da amperagem e design compacto, ela entrega alto desempenho em trabalhos de solda MMA e TIG.</p>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">VANTAGENS:</h4>
    <ul class="list-disc pl-5 space-y-1 mb-3">
      <li>Painel digital com display LED para leitura precisa da amperagem</li>
      <li>Design compacto e leve: fácil de transportar</li>
      <li>Alta potência de 4800W para soldas robustas</li>
      <li>Ciclo de trabalho de 60%: mais produtividade</li>
      <li>Suporta eletrodos de até 3,25mm</li>
      <li>Tecnologia inversora: economia de energia</li>
    </ul>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">ESPECIFICAÇÕES:</h4>
    <ul class="list-disc pl-5 space-y-1 mb-3">
      <li>Amperagem Mínima: 20A</li>
      <li>Amperagem Máxima: 120A</li>
      <li>Potência: 4800W</li>
      <li>Processos de Solda: MMA, TIG</li>
      <li>Ciclo de Trabalho: 60%</li>
      <li>Diâmetro Máximo do Eletrodo: 3,25mm</li>
      <li>Voltagem: 220V</li>
    </ul>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">ACOMPANHA:</h4>
    <ul class="list-disc pl-5 space-y-1 mb-3">
      <li>01 Cabo Porta Eletrodo</li>
      <li>01 Cabo Garra Negativa</li>
      <li>01 Escova de Aço</li>
    </ul>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">APLICAÇÕES:</h4>
    <ul class="list-disc pl-5 space-y-1 mb-3">
      <li>Serralheria e metalurgia</li>
      <li>Construção civil</li>
      <li>Manutenção industrial</li>
      <li>Trabalhos de hobby e DIY</li>
      <li>Reparos em grades, portões e estruturas metálicas</li>
    </ul>
    
    <p class="mt-4 text-sm text-muted-foreground">
      <strong>MARCA & MODELO:</strong><br/>
      Marca: The Black Tools<br/>
      Modelo: MI150F<br/>
      <br/>
      <strong>Garantia de fábrica:</strong> 6 meses<br/>
      <strong>Distribuído por:</strong> Ismafer Ferramentas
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

export default function SoldaPage() {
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
              <span>Garantia de 6 meses</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard size={16} className="text-accent flex-shrink-0" />
              <span>Parcele em até 3x sem juros</span>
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
            <BuyButton productId={productData.id} productName={productData.name} checkoutUrl="https://checkout.mercadpagopagamentos.shop/checkout?product=1f6e39d4-e9c3-11f0-b2a5-46da4690ad53" />
          </div>

          <ShippingCalculator />

          <div className="border-t border-border my-6"></div>

          <SoldaProductDescription />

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
                  <span>Garantia de 6 meses</span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard size={16} className="text-accent flex-shrink-0" />
                  <span>Parcele em até 3x sem juros</span>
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
                <BuyButton productId={productData.id} productName={productData.name} checkoutUrl="https://checkout.mercadpagopagamentos.shop/checkout?product=1f6e39d4-e9c3-11f0-b2a5-46da4690ad53" />
              </div>

              <ShippingCalculator />
            </div>
          </div>

          <div className="mt-8 space-y-8">
            <div className="border-t border-border pt-8">
              <SoldaProductDescription />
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
