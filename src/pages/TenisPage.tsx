import { useState, lazy, Suspense, useMemo, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Truck, Shield, Star, Zap } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImageGallery } from "@/components/product/ImageGallery";
import { PriceSection } from "@/components/product/PriceSection";
import { Breadcrumbs } from "@/components/product/Breadcrumbs";
import { SizeSelector } from "@/components/product/SizeSelector";
import { ModelSelector, type ModelOption } from "@/components/product/ModelSelector";
import { ExitIntentModal } from "@/components/product/ExitIntentModal";
import { tiktokPixel } from "@/hooks/useTikTokPixel";

// Lazy load below-the-fold components
const CustomerReviews = lazy(() => import("@/components/product/CustomerReviews").then(m => ({ default: m.CustomerReviews })));

// Import product images
import tenis2 from "@/assets/tenis-2.webp";
import tenis3 from "@/assets/tenis-3.webp";
import tenis4 from "@/assets/tenis-4.webp";
import tenis5 from "@/assets/tenis-5.webp";
import tenis6 from "@/assets/tenis-6.webp";
import tenis7 from "@/assets/tenis-7.webp";
import tenis8 from "@/assets/tenis-8.webp";
import tenis9 from "@/assets/tenis-9.webp";

// Import model thumbnails
import modeloGradient from "@/assets/tenis-modelo-gradient.webp";
import modeloSunset from "@/assets/tenis-modelo-sunset.webp";
import modeloOrange from "@/assets/tenis-modelo-orange.webp";
import modeloGreen from "@/assets/tenis-modelo-green.webp";
import modeloLime from "@/assets/tenis-modelo-lime.webp";

// Import HD images for each model
import gradientHD from "@/assets/tenis-gradient-hd.webp";
import sunsetHD from "@/assets/tenis-sunset-hd.webp";
import orangeHD from "@/assets/tenis-orange-hd.webp";
import greenHD from "@/assets/tenis-green-hd.webp";
import limeHD from "@/assets/tenis-lime-hd.webp";

// Import new color variations
import pinkNewHD from "@/assets/tenis-pink-new.webp";
import creamOrangeHD from "@/assets/tenis-cream-orange.webp";

// Import video
import tenisVideo from "@/assets/tenis-video.mp4";

// Import tabela de tamanhos
import tabelaTamanhos from "@/assets/tabela-tamanhos.png";

// Import review images
import reviewSabrina1 from "@/assets/review-sabrina-1.webp";
import reviewSabrina2 from "@/assets/review-sabrina-2.webp";
import reviewCamila1 from "@/assets/review-camila-1.webp";
import reviewCamila2 from "@/assets/review-camila-2.webp";
import reviewFernando1 from "@/assets/review-fernando-1.webp";
import reviewFernando2 from "@/assets/review-fernando-2.webp";
import reviewFernando3 from "@/assets/review-fernando-3.webp";
import reviewAnaPaula1 from "@/assets/review-ana-paula-1.webp";
import reviewAnaPaula2 from "@/assets/review-ana-paula-2.webp";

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

// Static data - defined outside component to prevent recreation
const BREADCRUMB_ITEMS = [
  { label: "Calçados", href: "/" },
  { label: "Tênis de Corrida", href: "#" },
  { label: "Carbon 3.0" },
] as const;

const SIZES = [34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45] as const;

const SECONDARY_IMAGES = [tenis2, tenis3, tenis4, tenis5, tenis6, tenis7, tenis8, tenis9];

const MODELS: ModelOption[] = [
  { 
    id: "gradient", 
    name: "Gradient", 
    thumbnail: modeloGradient,
    images: [gradientHD, ...SECONDARY_IMAGES] 
  },
  { 
    id: "sunset", 
    name: "Sunset", 
    thumbnail: modeloSunset,
    images: [sunsetHD, ...SECONDARY_IMAGES] 
  },
  { 
    id: "orange", 
    name: "Orange", 
    thumbnail: modeloOrange,
    images: [orangeHD, ...SECONDARY_IMAGES] 
  },
  { 
    id: "pink", 
    name: "Pink", 
    thumbnail: pinkNewHD,
    images: [pinkNewHD, ...SECONDARY_IMAGES] 
  },
  { 
    id: "green", 
    name: "Green", 
    thumbnail: modeloGreen,
    images: [greenHD, ...SECONDARY_IMAGES] 
  },
  { 
    id: "lime", 
    name: "Lime", 
    thumbnail: modeloLime,
    images: [limeHD, ...SECONDARY_IMAGES] 
  },
  { 
    id: "cream-orange", 
    name: "Cream/Orange", 
    thumbnail: creamOrangeHD,
    images: [creamOrangeHD, ...SECONDARY_IMAGES] 
  },
];

const PRODUCT_DATA = {
  id: "TENIS-CARBON-30",
  name: "Tênis de Corrida Chunta Carbon 3.0 - Placa de Carbono Ultra Leve",
  brand: "RAVR Road",
  reference: "CARBON30",
  sku: "CARBON30-001",
  images: SECONDARY_IMAGES,
  cashPrice: 77.80,
  oldPrice: 239.80,
  discount: 63,
  inStock: true,
  stockQuantity: 48,
  soldCount: 327,
  ranking: "1º Lugar em Tênis de Corrida",
  checkoutUrl: "https://pay.maxrunnerpagamentos.online/6YQPgjn6pJLgpxz",
} as const;

const REVIEWS = [
  {
    id: "1",
    author: "Sabrina Viana",
    date: "08/01/2026",
    rating: 5,
    text: "Tênis incrível! A placa de carbono realmente faz diferença na corrida. Super leve e confortável, uso para treinos e provas. Chegou rápido e bem embalado!",
    helpful: 34,
    images: [reviewSabrina1, reviewSabrina2],
  },
  {
    id: "2",
    author: "Camila Souza",
    date: "06/01/2026",
    rating: 5,
    text: "Comprei para meu marido e ele amou! O design é lindo e o conforto é impressionante. Ele usa para correr todos os dias e diz que nunca teve um tênis tão bom.",
    helpful: 28,
    images: [reviewCamila1, reviewCamila2],
  },
  {
    id: "3",
    author: "Fernando Costa",
    date: "04/01/2026",
    rating: 5,
    text: "Excelente custo-benefício! Placa de carbono por esse preço é muito difícil encontrar. O acabamento é de qualidade e o retorno de energia é muito bom.",
    helpful: 22,
    images: [reviewFernando1, reviewFernando2, reviewFernando3],
  },
  {
    id: "4",
    author: "Ana Paula",
    date: "02/01/2026",
    rating: 5,
    text: "Lindo demais! As cores são ainda mais bonitas ao vivo. Uso para academia e corrida leve, super confortável. Recomendo muito!",
    helpful: 19,
    images: [reviewAnaPaula1, reviewAnaPaula2],
  },
  {
    id: "5",
    author: "Marcos Oliveira",
    date: "29/12/2025",
    rating: 5,
    text: "Já é meu segundo par! Comprei outro de cor diferente porque o primeiro é muito bom. O amortecimento é perfeito para corridas longas.",
    helpful: 15,
  },
];

// Scroll to reviews handler
function scrollToReviews(e: React.MouseEvent) {
  e.preventDefault();
  document.getElementById('avaliacoes')?.scrollIntoView({ behavior: 'smooth' });
}

export default function TenisPage() {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedModel, setSelectedModel] = useState<string>(MODELS[0]?.id || "");
  const [hasChangedModel, setHasChangedModel] = useState(false);
  
  // TikTok Pixel - ViewContent
  useEffect(() => {
    tiktokPixel.trackViewContent({
      contents: [{
        content_id: PRODUCT_DATA.id,
        content_type: "product",
        content_name: PRODUCT_DATA.name,
        content_category: "Tênis de Corrida",
        price: PRODUCT_DATA.cashPrice,
        brand: PRODUCT_DATA.brand,
      }],
      value: PRODUCT_DATA.cashPrice,
      currency: "BRL",
      description: "Tênis de Corrida Carbon 3.0 com Placa de Carbono",
    });
  }, []);
  
  const currentModel = useMemo(
    () => MODELS.find(m => m.id === selectedModel) || MODELS[0],
    [selectedModel]
  );
  
  const currentImages = currentModel?.images || PRODUCT_DATA.images;
  
  const handleModelChange = useCallback((modelId: string) => {
    setSelectedModel(modelId);
    setHasChangedModel(true);
  }, []);

  const handleSizeChange = useCallback((size: number) => {
    setSelectedSize(size);
  }, []);

  const isButtonDisabled = !selectedSize;

  const handleBuyClick = useCallback(() => {
    if (!selectedSize || !currentModel) return;
    
    navigate("/checkout/tenis", {
      state: {
        model: currentModel.id,
        modelName: currentModel.name,
        size: selectedSize,
        quantity: quantity,
        price: PRODUCT_DATA.cashPrice,
        image: currentModel.images[0],
      }
    });
  }, [navigate, selectedSize, currentModel, quantity]);
  
  return (
    <div className="min-h-screen bg-background">
      <ExitIntentModal />
      
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-4">
        {/* Mobile Layout */}
        <div className="lg:hidden space-y-4">
          <Breadcrumbs items={BREADCRUMB_ITEMS} />

          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded super-discount-badge">
              🔥 SUPER DESCONTO
            </span>
            <span className="inline-flex items-center gap-1 bg-blue-600 text-white text-xs font-bold px-2.5 py-1.5 rounded">
              <CheckCircle size={12} /> OFERTA IMPERDÍVEL
            </span>
            <span className="text-xs text-primary">{PRODUCT_DATA.ranking}</span>
          </div>

          <div>
            <h1 className="text-lg font-normal text-foreground leading-snug">
              {PRODUCT_DATA.name}
            </h1>
            <a 
              href="#avaliacoes" 
              className="flex items-center gap-2 mt-2 hover:underline"
              onClick={scrollToReviews}
            >
              <div className="flex items-center gap-1">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span className="text-sm text-foreground">4.9</span>
              </div>
              <span className="text-sm text-primary">({PRODUCT_DATA.soldCount} avaliações)</span>
            </a>
          </div>

          <ImageGallery 
            images={currentImages} 
            productName={PRODUCT_DATA.name} 
            showPromoBadge={false}
            video={tenisVideo}
            videoPlacement="first"
            defaultShowVideo
            forceShowFirstImage={hasChangedModel}
          />

          <div className="space-y-3 py-1">
            {/* Etiqueta Últimas Unidades */}
            <span className="inline-flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
              <CheckCircle size={12} /> ÚLTIMAS UNIDADES
            </span>

            {/* Seletor de Modelo com Thumbnails - Dropdown */}
            <ModelSelector 
              models={MODELS}
              selectedModel={selectedModel}
              onSelectModel={handleModelChange}
            />

            {/* Seletor de Tamanho - Grid compacto com expansão */}
            <SizeSelector 
              sizes={[...SIZES]}
              selectedSize={selectedSize}
              onSelectSize={handleSizeChange}
            />
          </div>

          <div className="py-2">
            <PriceSection
              cashPrice={PRODUCT_DATA.cashPrice}
              oldPrice={PRODUCT_DATA.oldPrice}
              discount={PRODUCT_DATA.discount}
            />
          </div>

          <div className="space-y-2 text-sm text-foreground">
            <div className="flex items-center gap-2">
              <Truck size={16} className="text-accent flex-shrink-0" />
              <span>Frete grátis para todo o Brasil</span>
            </div>
            <div className="flex items-center gap-2 bg-accent/10 px-2 py-1.5 rounded-lg -mx-2">
              <Zap size={16} className="text-accent flex-shrink-0" />
              <span className="font-semibold text-accent">Envios para Capitais em até 2 dias</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-accent flex-shrink-0" />
              <span>Garantia de 90 dias</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-accent flex-shrink-0" />
              <span>Estoque disponível</span>
            </div>
          </div>

          <div className="space-y-3 py-2">
            <button 
              onClick={handleBuyClick} 
              disabled={isButtonDisabled}
              className={`w-full font-medium py-3.5 px-6 rounded-full transition-colors duration-150 text-base ${
                isButtonDisabled 
                  ? "bg-muted text-muted-foreground cursor-not-allowed" 
                  : "bg-accent hover:opacity-90 text-accent-foreground"
              }`}
              aria-label={`Comprar ${PRODUCT_DATA.name}`}
            >
              Comprar agora
            </button>
            {isButtonDisabled && (
              <p className="text-xs text-destructive text-center">Selecione um tamanho para continuar</p>
            )}
          </div>

          {/* Tabela de Tamanhos */}
          <div className="mt-4">
            <img 
              src={tabelaTamanhos} 
              alt="Tabela de Tamanhos - Guia de medidas do tênis" 
              className="w-full rounded-lg"
            />
          </div>

          <div className="border-t border-border my-6"></div>

          {/* Descrição do Produto */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground">Descrição do Produto</h2>
            <div className="prose prose-sm text-muted-foreground space-y-3">
              <p>
                O <strong>Tênis de Corrida Carbon 3.0</strong> é a escolha perfeita para corredores que buscam 
                performance máxima. Equipado com <strong>placa de carbono</strong> de última geração, oferece 
                retorno de energia excepcional e propulsão otimizada a cada passada.
              </p>
              <p>
                Design aerodinâmico com malha respirável de alta tecnologia que mantém seus pés frescos e secos 
                durante toda a corrida. O sistema de amortecimento em espuma de alta densidade absorve impactos 
                e proporciona conforto duradouro.
              </p>
              <h3 className="text-base font-semibold text-foreground mt-4">Características:</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Placa de carbono para máximo retorno de energia</li>
                <li>Malha respirável ultra leve</li>
                <li>Entressola em espuma de alta densidade</li>
                <li>Solado de borracha antiderrapante</li>
                <li>Design ergonômico para corridas longas</li>
                <li>Peso aproximado: 220g (tam. 40)</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border my-6"></div>

          <Suspense fallback={<SectionSkeleton />}>
            <CustomerReviews
              reviews={REVIEWS}
              averageRating={4.9}
              totalReviews={PRODUCT_DATA.soldCount}
            />
          </Suspense>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <Breadcrumbs items={BREADCRUMB_ITEMS} />

          <div className="flex items-center gap-2 flex-wrap mt-2 mb-3">
            <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded super-discount-badge">
              🔥 SUPER DESCONTO
            </span>
            <span className="inline-flex items-center gap-1 bg-blue-600 text-white text-xs font-bold px-2.5 py-1.5 rounded">
              <CheckCircle size={12} /> OFERTA IMPERDÍVEL
            </span>
            <span className="text-xs text-primary">{PRODUCT_DATA.ranking}</span>
          </div>

          <div className="mb-4">
            <h1 className="text-xl font-normal text-foreground leading-snug">
              {PRODUCT_DATA.name}
            </h1>
            <a 
              href="#avaliacoes" 
              className="flex items-center gap-2 mt-2 hover:underline cursor-pointer"
              onClick={scrollToReviews}
            >
              <div className="flex items-center gap-1">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span className="text-sm text-foreground">4.9</span>
              </div>
              <span className="text-sm text-primary">({PRODUCT_DATA.soldCount} avaliações)</span>
            </a>
          </div>

          <div className="grid lg:grid-cols-3 lg:gap-6">
            <div className="lg:col-span-2">
              <ImageGallery 
                images={currentImages} 
                productName={PRODUCT_DATA.name} 
                showPromoBadge={false}
                video={tenisVideo}
                videoPlacement="first"
                defaultShowVideo
                forceShowFirstImage={hasChangedModel}
              />

            </div>

            <div className="space-y-4">
              <div className="space-y-4">
              {/* Etiqueta Últimas Unidades */}
              <span className="inline-flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2.5 py-1.5 rounded">
                <CheckCircle size={12} /> ÚLTIMAS UNIDADES
              </span>

              {/* Seletor de Modelo com Thumbnails */}
              <ModelSelector 
                models={MODELS}
                selectedModel={selectedModel}
                onSelectModel={handleModelChange}
              />

                {/* Seletor de Tamanho Profissional */}
                <SizeSelector 
                  sizes={[...SIZES]}
                  selectedSize={selectedSize}
                  onSelectSize={handleSizeChange}
                />

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded super-discount-badge">
                    🔥 SUPER DESCONTO
                  </span>
                </div>
              </div>

              <PriceSection
                cashPrice={PRODUCT_DATA.cashPrice}
                oldPrice={PRODUCT_DATA.oldPrice}
                discount={PRODUCT_DATA.discount}
              />

              <div className="space-y-2 text-sm text-foreground">
                <div className="flex items-center gap-2">
                  <Truck size={16} className="text-accent flex-shrink-0" />
                  <span>Frete grátis para todo o Brasil</span>
                </div>
                <div className="flex items-center gap-2 bg-accent/10 px-2 py-1.5 rounded-lg -mx-2">
                  <Zap size={16} className="text-accent flex-shrink-0" />
                  <span className="font-semibold text-accent">Envios para Capitais em até 2 dias</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-accent flex-shrink-0" />
                  <span>Garantia de 90 dias</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-accent flex-shrink-0" />
                  <span>Estoque disponível</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button 
                  onClick={handleBuyClick} 
                  disabled={isButtonDisabled}
                  className={`w-full font-medium py-3.5 px-6 rounded-full transition-colors duration-150 text-base ${
                    isButtonDisabled 
                      ? "bg-muted text-muted-foreground cursor-not-allowed" 
                      : "bg-accent hover:opacity-90 text-accent-foreground"
                  }`}
                  aria-label={`Comprar ${PRODUCT_DATA.name}`}
                >
                  Comprar agora
                </button>
                {isButtonDisabled && (
                  <p className="text-xs text-destructive text-center">Selecione um tamanho para continuar</p>
                )}
              </div>

              
            </div>
          </div>

          <div className="mt-8 space-y-8">
            {/* Descrição do Produto */}
            <div className="border-t border-border pt-8">
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-foreground">Descrição do Produto</h2>
                <div className="prose prose-sm text-muted-foreground space-y-3 max-w-none">
                  <p>
                    O <strong>Tênis de Corrida Carbon 3.0</strong> é a escolha perfeita para corredores que buscam 
                    performance máxima. Equipado com <strong>placa de carbono</strong> de última geração, oferece 
                    retorno de energia excepcional e propulsão otimizada a cada passada.
                  </p>
                  <p>
                    Design aerodinâmico com malha respirável de alta tecnologia que mantém seus pés frescos e secos 
                    durante toda a corrida. O sistema de amortecimento em espuma de alta densidade absorve impactos 
                    e proporciona conforto duradouro.
                  </p>
                  <h3 className="text-base font-semibold text-foreground mt-4">Características:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Placa de carbono para máximo retorno de energia</li>
                    <li>Malha respirável ultra leve</li>
                    <li>Entressola em espuma de alta densidade</li>
                    <li>Solado de borracha antiderrapante</li>
                    <li>Design ergonômico para corridas longas</li>
                    <li>Peso aproximado: 220g (tam. 40)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <Suspense fallback={<SectionSkeleton />}>
                <CustomerReviews
                  reviews={REVIEWS}
                  averageRating={4.9}
                  totalReviews={PRODUCT_DATA.soldCount}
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
