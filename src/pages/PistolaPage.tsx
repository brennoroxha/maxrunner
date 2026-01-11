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
const PistolaProductDescription = lazy(() => import("@/components/product/PistolaProductDescription"));
const CustomerReviews = lazy(() => import("@/components/product/CustomerReviews").then(m => ({ default: m.CustomerReviews })));

// Import product images
import pistolaMain from "@/assets/pistola-main.webp";
import pistola2 from "@/assets/pistola-2.webp";
import pistola3 from "@/assets/pistola-3.webp";
import pistola4 from "@/assets/pistola-4.webp";
import pistola5 from "@/assets/pistola-5.webp";
import pistola6 from "@/assets/pistola-6.webp";
import pistola7 from "@/assets/pistola-7.webp";
import pistola8 from "@/assets/pistola-8.webp";

// Review images
import reviewMarcelo1 from "@/assets/review-marcelo-1.webp";
import reviewAna1 from "@/assets/review-ana-1.webp";
import reviewCarlosP1 from "@/assets/review-carlos-p-1.webp";
import reviewCarlosP2 from "@/assets/review-carlos-p-2.webp";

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
  { label: "Pistolas de Pintura", href: "#" },
  { label: "Pulverizadores" },
];

// Product data
const productData = {
  id: "PISTOLA21V",
  name: "Pistola Pintura Pulverizadora À Bateria 21v + Máscara E Luva Amarelo 127/220v",
  brand: "The Black Tools",
  reference: "TPP21A",
  sku: "KIT25000_22463_24958",
  images: [pistolaMain, pistola2, pistola3, pistola4, pistola5, pistola6, pistola7, pistola8],
  cashPrice: 77.90,
  oldPrice: 219.78,
  discount: 65,
  voltage: "127/220V",
  inStock: true,
  stockQuantity: 38,
  soldCount: 89,
  ranking: "2º Lugar em Pistolas de Pintura",
};

const reviews = [
  {
    id: "1",
    author: "Marcelo Santos",
    date: "20/12/2024",
    rating: 5,
    text: "Excelente pistola! Usei para pintar meu portão e o acabamento ficou profissional. A bateria dura bastante e os bicos são de ótima qualidade. Super recomendo!",
    helpful: 15,
    images: [reviewMarcelo1],
  },
  {
    id: "2",
    author: "Ana Paula Oliveira",
    date: "18/12/2024",
    rating: 5,
    text: "Comprei para pintar móveis de madeira em casa e adorei! Fácil de usar e limpar. A máscara e a luva que vieram junto são um bônus muito útil.",
    helpful: 11,
    images: [reviewAna1],
  },
  {
    id: "3",
    author: "Carlos Ferreira",
    date: "15/12/2024",
    rating: 5,
    text: "Produto sensacional! Pintei toda a cerca do meu quintal em um dia. O jato é uniforme e não desperdiça tinta. Melhor custo-benefício que já comprei.",
    helpful: 9,
    images: [reviewCarlosP1, reviewCarlosP2],
  },
  {
    id: "4",
    author: "Roberto Lima",
    date: "10/12/2024",
    rating: 5,
    text: "Uso para dar acabamento em peças de artesanato e funciona perfeitamente. Os diferentes bicos permitem variar o tipo de pintura. Muito prático não ter fio!",
    helpful: 7,
  },
  {
    id: "5",
    author: "Fernando Gomes",
    date: "05/12/2024",
    rating: 5,
    text: "Finalmente consegui pintar minha varanda sozinho. A pistola é leve, a bateria recarrega rápido e o resultado ficou incrível. Vale cada centavo!",
    helpful: 12,
  },
];

export default function PistolaPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedVoltage, setSelectedVoltage] = useState<string | null>(null);
  
  return (
    <div className="min-h-screen bg-background">
      
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-4">
        {/* ========== ESTRUTURA MERCADO LIVRE ========== */}
        
        {/* Mobile Layout */}
        <div className="lg:hidden space-y-4">
          {/* Breadcrumbs */}
          <Breadcrumbs items={breadcrumbItems} />

          {/* Badge "Mais vendido" + Ranking */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded super-discount-badge">
              🔥 SUPER DESCONTO
            </span>
            <span className="text-xs text-primary">{productData.ranking}</span>
          </div>

          {/* 1. Título do Produto */}
          <div>
            <h1 className="text-lg font-normal text-foreground leading-snug">
              {productData.name}
            </h1>
            {/* Rating clicável */}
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
              <span className="text-sm text-primary">(89 avaliações)</span>
            </a>
          </div>

          {/* 2. Galeria de Imagens */}
          <ImageGallery 
            images={productData.images} 
            productName={productData.name} 
            showPromoBadge={false}
          />

          {/* Opções do Produto */}
          <div className="space-y-3 py-2">
            {/* Cor */}
            <div className="text-sm">
              <span className="text-muted-foreground">Cor: </span>
              <span className="text-primary font-medium">Amarelo</span>
            </div>

            {/* Voltagem */}
            <div>
              <span className="text-sm text-muted-foreground">Voltagem: </span>
              <span className="text-sm text-foreground">Escolha</span>
              <div className="mt-2">
                <button 
                  onClick={() => setSelectedVoltage("127/220V")}
                  className={`px-4 py-2 text-sm border-2 rounded font-medium transition-colors ${
                    selectedVoltage === "127/220V" 
                      ? "border-primary bg-primary text-white" 
                      : "border-primary text-primary hover:bg-primary/5"
                  }`}
                >
                  127/220V
                </button>
              </div>
            </div>

            {/* Badge Oferta */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded super-discount-badge">
                🔥 SUPER DESCONTO
              </span>
            </div>
          </div>

          {/* 3. Preço */}
          <div className="py-2">
            <PriceSection
              cashPrice={productData.cashPrice}
              oldPrice={productData.oldPrice}
              discount={productData.discount}
            />
          </div>

          {/* Benefícios em texto simples */}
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

          {/* Estoque */}
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle size={16} className="text-accent" />
            <span className="text-foreground">Estoque disponível</span>
          </div>

          {/* 4. Quantidade e Botão de Compra (ÚNICO) */}
          <div className="space-y-3 py-2">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Quantidade:</span>
              <QuantitySelector quantity={quantity} onChange={setQuantity} />
              <span className="text-xs text-muted-foreground">({productData.stockQuantity} disponíveis)</span>
            </div>
            <BuyButton productId={productData.id} productName={productData.name} checkoutUrl="https://checkout.mercadpagopagamentos.shop/checkout?product=b373bbc5-e9c2-11f0-b2a5-46da4690ad53" />
          </div>

          {/* Calculadora de Frete */}
          <ShippingCalculator />

          {/* Divider */}
          <div className="border-t border-border my-6"></div>

          {/* 5. Descrição em TEXTO simples */}
          <Suspense fallback={<SectionSkeleton />}>
            <PistolaProductDescription />
          </Suspense>

          {/* Divider */}
          <div className="border-t border-border my-6"></div>

          {/* 6. Avaliações */}
          <Suspense fallback={<SectionSkeleton />}>
            <CustomerReviews
              reviews={reviews}
              averageRating={4.9}
              totalReviews={89}
            />
          </Suspense>
        </div>

        {/* Desktop Layout - Grid estilo Mercado Livre */}
        <div className="hidden lg:block">
          {/* Breadcrumbs */}
          <Breadcrumbs items={breadcrumbItems} />

          {/* Badge + Ranking */}
          <div className="flex items-center gap-2 flex-wrap mt-2 mb-3">
            <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded super-discount-badge">
              🔥 SUPER DESCONTO
            </span>
            <span className="text-xs text-primary">{productData.ranking}</span>
          </div>

          {/* Título do Produto */}
          <div className="mb-4">
            <h1 className="text-xl font-normal text-foreground leading-snug">
              {productData.name}
            </h1>
            {/* Rating clicável */}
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
              <span className="text-sm text-primary">(89 avaliações)</span>
            </a>
          </div>

          <div className="grid lg:grid-cols-3 lg:gap-6">
            {/* Coluna Esquerda - Galeria */}
            <div className="lg:col-span-2">
              <ImageGallery 
                images={productData.images} 
                productName={productData.name} 
                showPromoBadge={false}
              />
            </div>

            {/* Coluna Direita - Info do Produto */}
            <div className="space-y-4">

            {/* Opções do Produto */}
            <div className="space-y-3">
              {/* Cor */}
              <div className="text-sm">
                <span className="text-muted-foreground">Cor: </span>
                <span className="text-primary font-medium">Amarelo</span>
              </div>

              {/* Voltagem */}
              <div>
                <span className="text-sm text-muted-foreground">Voltagem: </span>
                <span className="text-sm text-foreground">Escolha</span>
                <div className="mt-2">
                  <button 
                    onClick={() => setSelectedVoltage("127/220V")}
                    className={`px-4 py-2 text-sm border-2 rounded font-medium transition-colors ${
                      selectedVoltage === "127/220V" 
                        ? "border-primary bg-primary text-white" 
                        : "border-primary text-primary hover:bg-primary/5"
                    }`}
                  >
                    127/220V
                  </button>
                </div>
              </div>

              {/* Badge Oferta */}
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded super-discount-badge">
                  🔥 SUPER DESCONTO
                </span>
              </div>
            </div>

            {/* Preço */}
            <PriceSection
              cashPrice={productData.cashPrice}
              oldPrice={productData.oldPrice}
              discount={productData.discount}
            />

            {/* Benefícios */}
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

            {/* Estoque */}
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle size={16} className="text-accent" />
              <span className="text-foreground">Estoque disponível</span>
            </div>

            {/* Quantidade e Compra */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Quantidade:</span>
                <QuantitySelector quantity={quantity} onChange={setQuantity} />
                <span className="text-xs text-muted-foreground">({productData.stockQuantity} disponíveis)</span>
              </div>
              <BuyButton productId={productData.id} productName={productData.name} checkoutUrl="https://checkout.mercadpagopagamentos.shop/checkout?product=b373bbc5-e9c2-11f0-b2a5-46da4690ad53" />
            </div>

            {/* Frete */}
            <ShippingCalculator />
            </div>
          </div>

          {/* Full width - Descrição e Reviews */}
          <div className="mt-8 space-y-8">
            <div className="border-t border-border pt-8">
              <Suspense fallback={<SectionSkeleton />}>
                <PistolaProductDescription />
              </Suspense>
            </div>

            <div className="border-t border-border pt-8">
              <Suspense fallback={<SectionSkeleton />}>
                <CustomerReviews
                  reviews={reviews}
                  averageRating={4.9}
                  totalReviews={89}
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
