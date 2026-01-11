import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Star, TrendingUp, Truck } from "lucide-react";

// Product images
import drillProduct from "@/assets/drill-product.webp";
import pistolaMain from "@/assets/pistola-main.webp";
import lavadoraMain from "@/assets/lavadora-main.webp";
import soldaMain from "@/assets/solda-main.webp";
import plasmaMain from "@/assets/plasma-main.webp";
import moduloMain from "@/assets/modulo-main.webp";
import tenisMain from "@/assets/tenis-main.webp";
import entregaRapidaBadge from "@/assets/entrega-rapida-badge.png";
import bannerCupons from "@/assets/banner-cupons.webp";
import bannerLiquidacao from "@/assets/banner-liquidacao-virada.jpeg";

interface Product {
  id: string;
  slug: string;
  name: string;
  image: string;
  cashPrice: number;
  oldPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  badgeType?: "trending" | "discount";
}

// Products sorted by price (lowest to highest)
const products: Product[] = [
  {
    id: "6",
    slug: "modulo-amplificador-taramps",
    name: "Modulo Amplificador Taramps Ts1200X4 2 Ohms 1200W Potencia Som Automotivo 4 Canais Branco",
    image: moduloMain,
    cashPrice: 99.70,
    oldPrice: 489.99,
    discount: 80,
    rating: 4.9,
    reviewCount: 312,
    badge: "SUPER DESCONTO",
    badgeType: "discount" as const,
  },
  {
    id: "1",
    slug: "parafusadeira-furadeira-impacto",
    name: "Parafusadeira Furadeira Impacto Profissional 2 Baterias Cor Amarelo",
    image: drillProduct,
    cashPrice: 74.80,
    oldPrice: 198.90,
    discount: 62,
    rating: 4.8,
    reviewCount: 156,
    badge: "OFERTA IMPERDÍVEL",
    badgeType: "trending" as const,
  },
  {
    id: "2",
    slug: "pistola-pintura-pulverizadora",
    name: "Pistola Pintura Pulverizadora À Bateria 21v + Máscara E Luva Amarelo 127/220v",
    image: pistolaMain,
    cashPrice: 77.90,
    oldPrice: 219.78,
    discount: 65,
    rating: 4.9,
    reviewCount: 89,
    badge: "SUPER DESCONTO",
    badgeType: "discount" as const,
  },
  {
    id: "3",
    slug: "lavadora-alta-pressao",
    name: "Lavadora De Alta Pressão Tblv175 1750psi Potência De 1500w",
    image: lavadoraMain,
    cashPrice: 119.80,
    oldPrice: 479.90,
    discount: 75,
    rating: 4.9,
    reviewCount: 203,
    badge: "SUPER DESCONTO",
    badgeType: "discount" as const,
  },
  {
    id: "4",
    slug: "maquina-solda-inversora",
    name: "Máquina De Solda Inversora Mini Mma Eletrodo Completa Amarelo 220v",
    image: soldaMain,
    cashPrice: 298.90,
    oldPrice: 478.80,
    discount: 38,
    rating: 4.9,
    reviewCount: 156,
    badge: "OFERTA IMPERDÍVEL",
    badgeType: "trending" as const,
  },
  {
    id: "5",
    slug: "maquina-corte-plasma",
    name: "Máquina De Corte Plasma Cut 40 Monofásica Vonder 220v",
    image: plasmaMain,
    cashPrice: 2450.00,
    oldPrice: 3200.00,
    discount: 23,
    rating: 4.9,
    reviewCount: 87,
    badge: "OFERTA IMPERDÍVEL",
    badgeType: "trending" as const,
  },
  {
    id: "7",
    slug: "tenis-corrida-carbon",
    name: "Tênis de Corrida Carbon 3.0 - Tecnologia de Absorção de Impacto",
    image: tenisMain,
    cashPrice: 77.80,
    oldPrice: 239.80,
    discount: 63,
    rating: 4.9,
    reviewCount: 847,
    badge: "MAIS VENDIDO",
    badgeType: "trending" as const,
  },
].sort((a, b) => a.cashPrice - b.cashPrice);

function ProductCard({ product }: { product: Product }) {
  return (
    <Link 
      to={`/produto/${product.slug}`}
      className="group bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-square bg-white p-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          decoding="async"
        />
        
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-2 left-2">
            {product.badgeType === "discount" ? (
              <span className="inline-flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1.5 rounded animate-pulse super-discount-badge">
                🔥 {product.badge}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 bg-accent text-white text-xs font-semibold px-2 py-1 rounded">
                <TrendingUp size={12} />
                {product.badge}
              </span>
            )}
          </div>
        )}

        {/* Fast delivery badge - positioned at bottom */}
        <div className="absolute bottom-2 left-2 right-2 flex justify-center">
          <img 
            src={entregaRapidaBadge} 
            alt="Produto com entrega rápida" 
            className="h-4 md:h-5 w-auto"
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="text-sm font-normal text-foreground line-clamp-2 min-h-[2.5rem] group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star size={14} className="text-yellow-500 fill-yellow-500" />
          <span className="text-sm text-foreground">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div>
          <p className="text-xs text-muted-foreground line-through">
            R$ {product.oldPrice.toFixed(2).replace('.', ',')}
          </p>
          <p className="text-xl font-semibold text-foreground">
            R$ {product.cashPrice.toFixed(2).replace('.', ',')}
          </p>
          <p className="text-xs text-accent font-medium">
            à vista no PIX
          </p>
        </div>

        {/* Free shipping */}
        <div className="flex items-center gap-1.5 text-accent">
          <Truck size={14} />
          <span className="text-xs font-medium">Frete grátis</span>
        </div>
      </div>
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Cupons Banner */}
        <div className="mb-6 rounded-xl overflow-hidden">
          <img 
            src={bannerCupons} 
            alt="Mais de R$ 1 Milhão em cupons de desconto" 
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Section Title */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-foreground">
            Produtos em Destaque
          </h2>
          <p className="text-sm text-muted-foreground">
            Aproveite as melhores ofertas com desconto exclusivo
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Liquidação Banner */}
        <div className="mt-8 rounded-xl overflow-hidden">
          <img 
            src={bannerLiquidacao} 
            alt="Liquidação da Virada - Até 60% off, parcele em até 12x, frete grátis" 
            className="w-full h-auto object-cover"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
