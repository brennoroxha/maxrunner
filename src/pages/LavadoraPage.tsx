import { useState, lazy, Suspense } from "react";
import { CheckCircle, Truck, Shield, CreditCard, Star } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImageGallery } from "@/components/product/ImageGallery";
import { PriceSection } from "@/components/product/PriceSection";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { BuyButton } from "@/components/product/BuyButton";
import { ShippingCalculator } from "@/components/product/ShippingCalculator";
import { Breadcrumbs } from "@/components/product/Breadcrumbs";


// Lazy load below-the-fold components
const LavadoraProductDescription = lazy(() => import("@/components/product/LavadoraProductDescription"));
const CustomerReviews = lazy(() => import("@/components/product/CustomerReviews").then(m => ({ default: m.CustomerReviews })));

// Import product images
import lavadoraMain from "@/assets/lavadora-main.webp";
import lavadora2 from "@/assets/lavadora-2.webp";
import lavadora3 from "@/assets/lavadora-3.webp";
import lavadora4 from "@/assets/lavadora-4.webp";
import lavadora5 from "@/assets/lavadora-5.webp";
import lavadora6 from "@/assets/lavadora-6.webp";

// Review images
import reviewPedro1 from "@/assets/review-pedro-1.webp";
import reviewPedro2 from "@/assets/review-pedro-2.webp";
import reviewMarina1 from "@/assets/review-marina-1.webp";
import reviewMarina2 from "@/assets/review-marina-2.webp";
import reviewJose1 from "@/assets/review-jose-1.webp";
import reviewJose2 from "@/assets/review-jose-2.webp";
import reviewJose3 from "@/assets/review-jose-3.webp";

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
  { label: "Lavadoras de Alta Pressão", href: "#" },
  { label: "TBLV175" },
];

// Product data
const productData = {
  id: "LAVADORA175",
  name: "Lavadora De Alta Pressão Tblv175 1750psi Potência De 1500w",
  brand: "The Black Tools",
  reference: "TBLV175",
  sku: "TBLV175-001",
  images: [lavadoraMain, lavadora2, lavadora3, lavadora4, lavadora5, lavadora6],
  cashPrice: 119.80,
  oldPrice: 479.90,
  discount: 75,
  voltage: "127/220V",
  inStock: true,
  stockQuantity: 25,
  soldCount: 203,
  ranking: "1º Lugar em Lavadoras de Alta Pressão",
};

const reviews = [
  {
    id: "1",
    author: "Pedro Oliveira",
    date: "28/12/2024",
    rating: 5,
    text: "Lavadora excelente! Uso para lavar meu carro toda semana e o resultado é impressionante. A pressão é forte e economiza muita água. Chegou bem embalada e funcionando perfeitamente!",
    helpful: 22,
    images: [reviewPedro1, reviewPedro2],
  },
  {
    id: "2",
    author: "Marina Silva",
    date: "25/12/2024",
    rating: 5,
    text: "Comprei para limpar o quintal e calçada da minha casa. Funciona muito bem, é leve e fácil de manusear. O sistema de stop total é ótimo para economizar energia. Super recomendo!",
    helpful: 18,
    images: [reviewMarina1, reviewMarina2],
  },
  {
    id: "3",
    author: "José Almeida",
    date: "20/12/2024",
    rating: 5,
    text: "Uso na oficina para lavar as peças e o chão. Potência boa para o preço, a mangueira de 5 metros dá uma boa mobilidade. O engate rápido facilita muito a montagem.",
    helpful: 15,
    images: [reviewJose1, reviewJose2, reviewJose3],
  },
  {
    id: "4",
    author: "Fernanda Costa",
    date: "15/12/2024",
    rating: 5,
    text: "Perfeita para lavar as cadeiras de jardim e o portão. A economia de água é real, uso muito menos que antes com a mangueira comum. Vale muito a pena!",
    helpful: 11,
  },
  {
    id: "5",
    author: "Ricardo Souza",
    date: "10/12/2024",
    rating: 5,
    text: "Lavei minha moto e ficou impecável! A pressão tira toda sujeira difícil. O recipiente de sabão é prático e ajuda muito na limpeza. Produto de qualidade!",
    helpful: 9,
  },
];

export default function LavadoraPage() {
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
            <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded super-discount-badge">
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
              <span className="text-sm text-primary">(203 avaliações)</span>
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
              <div className="flex gap-2 mt-2">
                <button 
                  onClick={() => setSelectedVoltage("127V")}
                  className={`px-4 py-2 text-sm border-2 rounded font-medium transition-colors ${
                    selectedVoltage === "127V" 
                      ? "border-primary bg-primary text-white" 
                      : "border-primary text-primary hover:bg-primary/5"
                  }`}
                >
                  127V
                </button>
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
              <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded super-discount-badge">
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
              <span>Garantia de 90 dias</span>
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
            <BuyButton productId={productData.id} productName={productData.name} checkoutUrl="https://checkout.mercadpagopagamentos.shop/checkout?product=056bf422-e9c3-11f0-b2a5-46da4690ad53" />
          </div>

          <ShippingCalculator />

          <div className="border-t border-border my-6"></div>

          <Suspense fallback={<SectionSkeleton />}>
            <LavadoraProductDescription />
          </Suspense>

          <div className="border-t border-border my-6"></div>

          <Suspense fallback={<SectionSkeleton />}>
            <CustomerReviews
              reviews={reviews}
              averageRating={4.9}
              totalReviews={203}
            />
          </Suspense>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="flex items-center gap-2 flex-wrap mt-2 mb-3">
            <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded super-discount-badge">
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
              <span className="text-sm text-primary">(203 avaliações)</span>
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
                  <div className="flex gap-2 mt-2">
                    <button 
                      onClick={() => setSelectedVoltage("127V")}
                      className={`px-4 py-2 text-sm border-2 rounded font-medium transition-colors ${
                        selectedVoltage === "127V" 
                          ? "border-primary bg-primary text-white" 
                          : "border-primary text-primary hover:bg-primary/5"
                      }`}
                    >
                      127V
                    </button>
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
                  <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded super-discount-badge">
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
                  <span>Garantia de 90 dias</span>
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
                <BuyButton productId={productData.id} productName={productData.name} checkoutUrl="https://checkout.mercadpagopagamentos.shop/checkout?product=056bf422-e9c3-11f0-b2a5-46da4690ad53" />
              </div>

              <ShippingCalculator />
            </div>
          </div>

          <div className="mt-8 space-y-8">
            <div className="border-t border-border pt-8">
              <Suspense fallback={<SectionSkeleton />}>
                <LavadoraProductDescription />
              </Suspense>
            </div>

            <div className="border-t border-border pt-8">
              <Suspense fallback={<SectionSkeleton />}>
                <CustomerReviews
                  reviews={reviews}
                  averageRating={4.9}
                  totalReviews={203}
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
