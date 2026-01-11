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
const ProductDescription = lazy(() => import("@/components/product/ProductDescription").then(m => ({ default: m.ProductDescription })));
const CustomerReviews = lazy(() => import("@/components/product/CustomerReviews").then(m => ({ default: m.CustomerReviews })));

// Import product images and video
import drillKit from "@/assets/drill-kit.webp";
import drillUsage from "@/assets/drill-usage.webp";
import drillProduct from "@/assets/drill-product.webp";
import drillVideo from "@/assets/drill-video.mp4";
import reviewJoao1 from "@/assets/review-joao-1.webp";
import reviewJoao2 from "@/assets/review-joao-2.webp";
import reviewJoao3 from "@/assets/review-joao-3.webp";
import reviewJoao4 from "@/assets/review-joao-4.webp";
import reviewJoao5 from "@/assets/review-joao-5.webp";
import reviewCarlos1 from "@/assets/review-carlos-1.webp";
import reviewCarlos2 from "@/assets/review-carlos-2.webp";
import reviewCarlos3 from "@/assets/review-carlos-3.webp";
import reviewRoberto1 from "@/assets/review-roberto-1.webp";
import reviewRoberto2 from "@/assets/review-roberto-2.webp";
import reviewRoberto3 from "@/assets/review-roberto-3.webp";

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
  { label: "Furadeiras e Parafusadeiras", href: "#" },
  { label: "Parafusadeiras" },
];

// Product data
const productData = {
  id: "MLB2066554423",
  name: "Parafusadeira Furadeira Impacto Profissional 2 Baterias Cor Amarelo",
  brand: "XR",
  reference: "XR-48V",
  sku: "2066554423",
  images: [drillProduct, drillKit, drillUsage],
  cashPrice: 74.80,
  installmentPrice: 83.00,
  installments: 3,
  installmentValue: 24.93,
  oldPrice: 198.90,
  discount: 62,
  voltage: "48V",
  inStock: true,
  stockQuantity: 50,
  soldCount: 156,
  ranking: "3º Lugar em Parafusadeiras",
};

const reviews = [
  {
    id: "1",
    author: "João Silva",
    date: "15/12/2024",
    rating: 5,
    text: "Testei primeiro. Fácil de manusear, com marcador de nível, peso razoável, boa potência para furos em parede de cimento e madeiras. Lembrando que é pra tarefas domésticas ou leves. Aprovado o produto. A outra que comprei dei de presente pra minha amiga, que também aprovou o produto.",
    helpful: 12,
    images: [reviewJoao1, reviewJoao2, reviewJoao3, reviewJoao4, reviewJoao5],
  },
  {
    id: "2",
    author: "Carlos Silva",
    date: "10/12/2024",
    rating: 5,
    text: "Sensacional furadeira/parafusadeira, super potente, tem uma boa pegada, agora vou montar o meu segundo uninho. 😉👍",
    helpful: 8,
    images: [reviewCarlos1, reviewCarlos2, reviewCarlos3],
  },
  {
    id: "3",
    author: "Roberto Soares",
    date: "05/12/2024",
    rating: 5,
    text: "Que material excelente, melhor compra do ano, super recomendo!!!",
    helpful: 6,
    images: [reviewRoberto1, reviewRoberto2, reviewRoberto3],
  },
  {
    id: "4",
    author: "Marcos Eletricista",
    date: "01/12/2024",
    rating: 5,
    text: "Excelente furadeira! As baterias duram bastante e o torque é constante. Uso diariamente nas instalações e nunca me deixou na mão.",
    helpful: 5,
  },
  {
    id: "5",
    author: "Fernando Santos",
    date: "28/11/2024",
    rating: 5,
    text: "Comprei para uso doméstico e está dando conta do recado. Montei vários móveis e instalei prateleiras com ela. Super recomendo a parafusadeira!",
    helpful: 9,
  },
];

const productDescription = `
<h3>Furadeira Parafusadeira a Bateria 48V – Potência e Versatilidade em Suas Mãos!</h3>

<p>Seja para projetos profissionais ou tarefas do dia a dia, esta furadeira/parafusadeira 48V é a escolha ideal para quem busca alto desempenho, durabilidade e praticidade reunidos em uma única ferramenta.</p>

<p>Projetada com foco em eficiência e conforto, ela entrega potência para perfurar madeira, metal e plástico com precisão, além de garantir agilidade na fixação de parafusos. Com design moderno, empunhadura ergonômica e acessórios completos, ela é indispensável em qualquer caixa de ferramentas.</p>

<h4>Principais Benefícios</h4>

<p><strong>Alta potência com controle total</strong><br/>
Torque máximo de 32 Nm com velocidade variável e reversível — ideal para trabalhos que exigem precisão e força.</p>

<p><strong>Liberdade sem fio e bateria extra</strong><br/>
Com duas baterias recarregáveis de 1.300 mAh, você trabalha por mais tempo, sem interrupções e sem depender de tomada.</p>

<p><strong>Design ergonômico e confortável</strong><br/>
Empunhadura com revestimento Soft Grip garante firmeza e conforto, mesmo em usos prolongados.</p>

<p><strong>Versatilidade em diversos materiais</strong><br/>
Perfura e parafusa em madeira, metal, plástico e mais — perfeita para qualquer desafio.</p>

<p><strong>Maleta prática e completa</strong><br/>
Acompanha maleta resistente com todos os acessórios organizados e prontos para uso.</p>

<h4>Aplicações Recomendadas</h4>
<ul>
  <li><strong>Marcenaria:</strong> Montagem de móveis, fixação de peças em MDF e madeira maciça.</li>
  <li><strong>Uso doméstico:</strong> Reparos rápidos, pendurar quadros, instalar prateleiras.</li>
  <li><strong>Construção civil:</strong> Perfurações em chapas metálicas, instalação de painéis e estruturas leves.</li>
  <li><strong>Bricolagem:</strong> Projetos DIY com agilidade e acabamento profissional.</li>
</ul>

<h4>O que vem na embalagem</h4>
<ul>
  <li>01 Furadeira/Parafusadeira 48V</li>
  <li>02 Baterias recarregáveis 1300mAh</li>
  <li>01 Carregador bivolt</li>
  <li>01 Extensor flexível</li>
  <li>06 Bits</li>
  <li>06 Brocas</li>
  <li>09 Soquetes</li>
  <li>01 Conector de bits</li>
  <li>01 Conector de broca</li>
  <li>01 Maleta para transporte</li>
</ul>

<h4>Ficha Técnica</h4>
<ul>
  <li><strong>Mandril:</strong> 3/8" (10 mm) com aperto rápido</li>
  <li><strong>Velocidade:</strong> 0-400 / 0-1400 RPM (variável e reversível)</li>
  <li><strong>Torque:</strong> 17+1 níveis + torque máximo de 32Nm</li>
  <li><strong>Bateria:</strong> 1.300 mAh (x2 unidades)</li>
  <li><strong>Voltagem:</strong> Bivolt automático</li>
  <li><strong>Peso:</strong> 1,25 kg</li>
  <li><strong>Dimensões:</strong> 20 x 8 x 20 cm</li>
</ul>

<h4>Por que escolher este modelo?</h4>
<ul>
  <li>Maior autonomia com bateria extra</li>
  <li>Precisão e controle total para trabalhos exigentes</li>
  <li>Organização e praticidade com maleta e acessórios</li>
  <li>Ferramenta completa, pronta para qualquer situação</li>
</ul>

<p><strong>Garantia do vendedor: 90 dias</strong></p>
`;

export function ProductPage() {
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
            <span className="inline-flex items-center gap-1 bg-accent text-white text-xs font-medium px-2 py-1 rounded">
              <TrendingUp size={12} />
              Mais vendido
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
                <span className="text-sm text-foreground">4.8</span>
              </div>
              <span className="text-sm text-primary">(156 avaliações)</span>
            </a>
          </div>

          {/* 2. Galeria de Imagens - Miniaturas à esquerda */}
          <ImageGallery 
            images={productData.images} 
            productName={productData.name} 
            video={drillVideo}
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
              <span className="inline-flex items-center gap-1 bg-accent text-white text-xs font-semibold px-2 py-1 rounded">
                🏷️ OFERTA IMPERDÍVEL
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
              <span>Garantia de 90 dias</span>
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
            <BuyButton productId={productData.id} productName={productData.name} />
          </div>

          {/* Calculadora de Frete */}
          <ShippingCalculator />

          {/* Divider */}
          <div className="border-t border-border my-6"></div>

          {/* 5. Descrição em TEXTO simples */}
          <Suspense fallback={<SectionSkeleton />}>
            <ProductDescription
              description={productDescription}
              reference={productData.reference}
              brand={productData.brand}
            />
          </Suspense>

          {/* Divider */}
          <div className="border-t border-border my-6"></div>

          {/* 6. Avaliações */}
          <Suspense fallback={<SectionSkeleton />}>
            <CustomerReviews
              reviews={reviews}
              averageRating={4.8}
              totalReviews={156}
            />
          </Suspense>
        </div>

        {/* Desktop Layout - Grid estilo Mercado Livre */}
        <div className="hidden lg:block">
          {/* Breadcrumbs */}
          <Breadcrumbs items={breadcrumbItems} />

          {/* Badge "Mais vendido" + Ranking */}
          <div className="flex items-center gap-2 flex-wrap mt-2 mb-3">
            <span className="inline-flex items-center gap-1 bg-accent text-white text-xs font-medium px-2 py-1 rounded">
              <TrendingUp size={12} />
              Mais vendido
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
                <span className="text-sm text-foreground">4.8</span>
              </div>
              <span className="text-sm text-primary">(156 avaliações)</span>
            </a>
          </div>

          <div className="grid lg:grid-cols-3 lg:gap-6">
            {/* Coluna Esquerda - Galeria */}
            <div className="lg:col-span-2">
              <ImageGallery 
                images={productData.images} 
                productName={productData.name} 
                video={drillVideo}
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
                <span className="inline-flex items-center gap-1 bg-accent text-white text-xs font-semibold px-2 py-1 rounded">
                  🏷️ OFERTA IMPERDÍVEL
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
                <span>Garantia de 90 dias</span>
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
              <BuyButton productId={productData.id} productName={productData.name} />
            </div>

            {/* Frete */}
            <ShippingCalculator />
            </div>
          </div>

          {/* Full width - Descrição e Reviews */}
          <div className="mt-8 space-y-8">
            <div className="border-t border-border pt-8">
              <Suspense fallback={<SectionSkeleton />}>
                <ProductDescription
                  description={productDescription}
                  reference={productData.reference}
                  brand={productData.brand}
                />
              </Suspense>
            </div>

            <div className="border-t border-border pt-8">
              <Suspense fallback={<SectionSkeleton />}>
                <CustomerReviews
                  reviews={reviews}
                  averageRating={4.8}
                  totalReviews={156}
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
