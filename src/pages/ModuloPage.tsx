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
import moduloMain from "@/assets/modulo-main.webp";
import modulo2 from "@/assets/modulo-2.webp";
import modulo3 from "@/assets/modulo-3.webp";
import modulo4 from "@/assets/modulo-4.webp";
import modulo5 from "@/assets/modulo-5.webp";
import modulo6 from "@/assets/modulo-6.webp";
import modulo7 from "@/assets/modulo-7.webp";
import modulo8 from "@/assets/modulo-8.webp";
import modulo9 from "@/assets/modulo-9.webp";
import modulo10 from "@/assets/modulo-10.webp";

// Review images
import reviewLucas1 from "@/assets/review-lucas-1.webp";
import reviewLucas2 from "@/assets/review-lucas-2.webp";
import reviewCarlosM1 from "@/assets/review-carlos-m-1.webp";
import reviewCarlosM2 from "@/assets/review-carlos-m-2.webp";
import reviewCarlosM3 from "@/assets/review-carlos-m-3.webp";
import reviewRobertoM1 from "@/assets/review-roberto-m-1.webp";
import reviewRobertoM2 from "@/assets/review-roberto-m-2.webp";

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
  { label: "Som Automotivo", href: "/" },
  { label: "Módulos Amplificadores", href: "#" },
  { label: "Taramps" },
];

// Product data
const productData = {
  id: "TARAMPTS1200X4",
  name: "Modulo Amplificador Taramps Ts1200X4 2 Ohms 1200W Potencia Som Automotivo Alto Falante Driver Super Tweeter Entrada RCA 4 Canais Estereo Crossover HPL LPF FULL Conexao Bridge Branco Carro Camionete",
  brand: "Taramps",
  reference: "TS 1200X4 2 Ohms",
  sku: "MODULO-TS1200X4",
  images: [moduloMain, modulo2, modulo3, modulo4, modulo5, modulo6, modulo7, modulo8, modulo9, modulo10],
  cashPrice: 99.70,
  oldPrice: 489.99,
  discount: 80,
  inStock: true,
  stockQuantity: 45,
  soldCount: 312,
  ranking: "1º Lugar em Módulos Amplificadores",
};

const reviews = [
  {
    id: "1",
    author: "Lucas Henrique",
    date: "02/01/2025",
    rating: 5,
    text: "Módulo sensacional! Potência real de 1200W, som limpo e sem distorção. Instalei no meu Civic e ficou perfeito. Taramps nunca decepciona!",
    helpful: 45,
    images: [reviewLucas1, reviewLucas2],
  },
  {
    id: "2",
    author: "Carlos Eduardo",
    date: "30/12/2024",
    rating: 5,
    text: "Excelente custo-benefício! Já instalei mais de 50 desses em clientes. Qualidade top, não aquece e a potência é real. Super recomendo!",
    helpful: 38,
    images: [reviewCarlosM1, reviewCarlosM2, reviewCarlosM3],
  },
  {
    id: "3",
    author: "Roberto Almeida",
    date: "27/12/2024",
    rating: 5,
    text: "O melhor módulo 4 canais dessa faixa de preço. Crossover integrado funciona muito bem. A entrada high input é perfeita para multimídias originais.",
    helpful: 29,
    images: [reviewRobertoM1, reviewRobertoM2],
  },
  {
    id: "4",
    author: "Fernando Costa",
    date: "23/12/2024",
    rating: 5,
    text: "Instalei na minha Hilux para tocar kit 2 vias + subwoofer em bridge. Som alto, limpo e potente. Acabamento impecável!",
    helpful: 22,
  },
  {
    id: "5",
    author: "André Souza",
    date: "19/12/2024",
    rating: 5,
    text: "Uso em competições de SPL e o módulo aguenta tudo. Classe D eficiente, não esquenta nem em dia de sol forte. Produto brasileiro de qualidade!",
    helpful: 18,
  },
];

// Product Description Component
function ModuloProductDescription() {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const fichaTecnica = [
    { label: "Marca", value: "Taramps" },
    { label: "Linha", value: "TS" },
    { label: "Modelo", value: "TS 1200X4 2 Ohms" },
    { label: "Potência de Saída", value: "1.200 W" },
    { label: "Cor", value: "Branco" },
    { label: "Tipo de Veículo", value: "Carro/Caminhonete" },
    { label: "Quantidade de Canais", value: "4" },
    { label: "Classe do Amplificador", value: "D" },
    { label: "Tensão de Alimentação", value: "9V a 16V" },
    { label: "Resposta de Frequência", value: "8 Hz a 25 kHz" },
    { label: "Dimensões (C x L x A)", value: "25 x 13,8 x 4,8 cm" },
    { label: "Peso", value: "1,24 kg" },
    { label: "Origem", value: "Brasil" },
    { label: "Garantia", value: "12 meses" },
  ];

  const productDescription = `
    <h4 class="font-semibold text-foreground mb-2">MÓDULO AMPLIFICADOR TS 1200X4 - Taramps</h4>
    
    <p class="mb-3">O módulo amplificador digital TS 1200X4 da Taramps foi desenvolvido com a mais alta performance pros mais variados tipos de sistemas de som automotivo. É um multicanal estéreo, sendo 4 canais de 300 watts rms à 2 ohms, e permite ligação em bridge, sendo 2 canais de 600 watts rms à 4 ohms, com potência máxima de 1200 watts rms.</p>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">DIFERENCIAIS:</h4>
    <ul class="list-disc pl-5 space-y-1 mb-3">
      <li>Entrada fio de 4 canais individuais e acionamento automático</li>
      <li>Atende players e multimídias originais sem adaptadores</li>
      <li>Novo conector de alimentação robusto e prático</li>
      <li>Full range: compatível com alto-falantes, drivers e super tweeters</li>
      <li>Crossover integrado (HPF, LPF, FULL)</li>
      <li>Ajuste de ganho compatível com CD/DVD e players MP3</li>
    </ul>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">ESPECIFICAÇÕES TÉCNICAS:</h4>
    <ul class="list-disc pl-5 space-y-1 mb-3">
      <li>Classe de operação: Classe D</li>
      <li>Número de canais: 4</li>
      <li>Potência @14,4V – 2 ohms estéreo: 4 x 300W RMS</li>
      <li>Potência @14,4V – 4 ohms bridge: 2 x 600W RMS</li>
      <li>Impedância mínima estéreo: 2 ohms</li>
      <li>Impedância mínima bridge: 4 ohms</li>
      <li>Sensibilidade entrada RCA: 4V (min.) / 250mV (max.)</li>
      <li>Sensibilidade entrada fio: >10V (min.) / 3V (max.)</li>
      <li>Resposta de frequência: 8Hz a 25kHz (-3dB)</li>
      <li>Crossover LPF fixo: 90Hz</li>
      <li>Crossover HPF fixo: 90Hz</li>
      <li>Tensão de alimentação: 9 a 16V</li>
      <li>Consumo em repouso: 0,9A</li>
      <li>Consumo máximo musical @14,4VDC: 55A</li>
      <li>Sistema de proteção: Curto na saída</li>
      <li>Dimensões: 25cm x 13,8cm x 4,8cm</li>
      <li>Peso: 1,24 kg</li>
    </ul>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">APLICAÇÕES:</h4>
    <ul class="list-disc pl-5 space-y-1 mb-3">
      <li>Alto-falantes de portas e tampão</li>
      <li>Carros, caminhonetes, picapes, SUVs</li>
      <li>Caixas de moto propaganda</li>
      <li>Kit 2 vias, kit 4 vias, coaxial, triaxial, quadriaxial</li>
      <li>Alto-falantes 4", 5", 6", 6x9", 5x7"</li>
      <li>Caixa trio, caixas bob, caixas residenciais</li>
    </ul>
    
    <h4 class="font-semibold text-foreground mb-2 mt-4">CONTEÚDO DA EMBALAGEM:</h4>
    <ul class="list-disc pl-5 space-y-1 mb-3">
      <li>01 Módulo amplificador TS 1200X4 2 ohms</li>
      <li>Conector para entrada de áudio por fio (input) ~20cm</li>
      <li>QR code para download do manual</li>
      <li>01 Adesivo Taramps</li>
    </ul>
    
    <p class="mt-4 text-sm text-muted-foreground">
      <strong>MARCA & MODELO:</strong><br/>
      Marca: Taramps<br/>
      Modelo: TS 1200X4 2 Ohms<br/>
      <br/>
      <strong>Garantia de fábrica:</strong> 12 meses<br/>
      <strong>Importante:</strong> Recomendamos que a instalação seja realizada por um profissional especializado.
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

export default function ModuloPage() {
  const [quantity, setQuantity] = useState(1);
  
  return (
    <div className="min-h-screen bg-background">
      
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-4">
        {/* Mobile Layout */}
        <div className="lg:hidden space-y-4">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded animate-pulse super-discount-badge">
              🔥 SUPER DESCONTO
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
              <span className="text-primary font-medium">Branco</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded animate-pulse super-discount-badge">
                🔥 SUPER DESCONTO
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
            <BuyButton productId={productData.id} productName={productData.name} checkoutUrl="https://checkout.mercadpagopagamentos.shop/checkout?product=ce69646e-e9c2-11f0-b2a5-46da4690ad53" />
          </div>

          <ShippingCalculator />

          <div className="border-t border-border my-6"></div>

          <ModuloProductDescription />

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
            <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded animate-pulse super-discount-badge">
              🔥 SUPER DESCONTO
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
                  <span className="text-primary font-medium">Branco</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded animate-pulse super-discount-badge">
                    🔥 SUPER DESCONTO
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
                <BuyButton productId={productData.id} productName={productData.name} checkoutUrl="https://checkout.mercadpagopagamentos.shop/checkout?product=ce69646e-e9c2-11f0-b2a5-46da4690ad53" />
              </div>

              <ShippingCalculator />
            </div>
          </div>

          <div className="mt-8 space-y-8">
            <div className="border-t border-border pt-8">
              <ModuloProductDescription />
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
