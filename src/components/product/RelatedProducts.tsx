import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { useState, useRef } from "react";

interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  installmentPrice: number;
  installments: number;
}

interface RelatedProductsProps {
  products: Product[];
  title?: string;
}

export function RelatedProducts({ products, title = "Produtos Relacionados" }: RelatedProductsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = 280;
    const newScrollLeft = scrollRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
    scrollRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <div className="section-box relative">
      <h2 className="text-lg font-semibold text-foreground mb-6 pb-2 border-b border-border">
        {title}
      </h2>

      {/* Navigation buttons */}
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 translate-y-4 z-10 p-2 bg-white shadow-lg rounded-full hover:bg-secondary transition-colors"
          aria-label="Anterior"
        >
          <ChevronLeft size={20} />
        </button>
      )}
      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 translate-y-4 z-10 p-2 bg-white shadow-lg rounded-full hover:bg-secondary transition-colors"
          aria-label="Próximo"
        >
          <ChevronRight size={20} />
        </button>
      )}

      {/* Products carousel */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 -mx-2 px-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map((product) => (
          <a
            key={product.id}
            href="#"
            className="product-card flex-shrink-0 w-56 group"
          >
            <div className="aspect-square bg-white rounded-lg mb-3 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                decoding="async"
              />
            </div>
            <h3 className="text-sm font-medium text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <p className="text-lg font-bold price-cash mb-1">
              {formatPrice(product.price)}
            </p>
            <p className="text-xs text-muted-foreground">
              ou {product.installments}x de {formatPrice(product.installmentPrice / product.installments)}
            </p>
            <button className="w-full mt-3 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors flex items-center justify-center gap-2">
              <ShoppingCart size={16} />
              Comprar
            </button>
          </a>
        ))}
      </div>
    </div>
  );
}
