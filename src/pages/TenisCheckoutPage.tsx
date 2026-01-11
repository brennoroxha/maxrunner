import { useState, useEffect, useCallback, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createPixPayment } from "@/services/pixPayment";
import { useToast } from "@/hooks/use-toast";
import { tiktokPixel } from "@/hooks/useTikTokPixel";
import { 
  Shield, 
  Lock, 
  Truck, 
  CheckCircle, 
  CreditCard, 
  QrCode,
  User,
  Mail,
  Phone,
  MapPin,
  Home,
  Building2,
  Hash,
  ShoppingBag,
  Star,
  Zap,
  Building,
  ShieldCheck,
  PackageCheck,
  Award,
  AlertCircle
} from "lucide-react";
import logoMaxRunner from "@/assets/logo-max-runner-transparent.png";
import { Footer } from "@/components/layout/Footer";

// Import review images
import reviewSabrina1 from "@/assets/review-sabrina-1.webp";
import reviewSabrina2 from "@/assets/review-sabrina-2.webp";
import reviewFernando1 from "@/assets/review-fernando-1.webp";
import reviewFernando2 from "@/assets/review-fernando-2.webp";
import reviewFernando3 from "@/assets/review-fernando-3.webp";
import reviewCamila1 from "@/assets/review-camila-1.webp";
import reviewCamila2 from "@/assets/review-camila-2.webp";

// Avaliações reais do produto (puxadas da página do produto)
const PRODUCT_REVIEWS = [
  {
    id: "1",
    author: "Sabrina V.",
    rating: 5,
    text: "Tênis incrível! A placa de carbono realmente faz diferença na corrida. Super leve e confortável!",
    images: [reviewSabrina1, reviewSabrina2],
  },
  {
    id: "2",
    author: "Fernando C.",
    rating: 5,
    text: "Excelente custo-benefício! Placa de carbono por esse preço é muito difícil encontrar.",
    images: [reviewFernando1, reviewFernando2, reviewFernando3],
  },
  {
    id: "3",
    author: "Camila S.",
    rating: 5,
    text: "Comprei para meu marido e ele amou! O design é lindo e o conforto é impressionante.",
    images: [reviewCamila1, reviewCamila2],
  },
];

const REVIEW_STATS = {
  averageRating: 4.9,
  totalReviews: 327,
};

// Dados de prova social
const socialProofMessages = [
  { name: "Maria", city: "São Paulo" },
  { name: "Carlos", city: "Belo Horizonte" },
  { name: "Ana", city: "Curitiba" },
  { name: "João", city: "Rio de Janeiro" },
  { name: "Fernanda", city: "Porto Alegre" },
  { name: "Rafael", city: "Brasília" },
  { name: "Juliana", city: "Salvador" },
  { name: "Pedro", city: "Recife" },
  { name: "Camila", city: "Fortaleza" },
  { name: "Lucas", city: "Florianópolis" },
  { name: "Amanda", city: "Goiânia" },
  { name: "Bruno", city: "Manaus" },
];

// Componente de Toast de Prova Social
function SocialProofToast({ message, isVisible }: { message: { name: string; city: string } | null; isVisible: boolean }) {
  if (!message) return null;
  
  return (
    <div
      className={`
        fixed bottom-20 left-4 z-40
        transition-all duration-500 ease-out pointer-events-none
        ${isVisible 
          ? "opacity-100 translate-y-0" 
          : "opacity-0 translate-y-4"
        }
      `}
    >
      <div className="bg-gray-800/90 backdrop-blur-md rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg">
        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
          <ShoppingBag size={10} className="text-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white text-[11px] font-medium truncate">
            {message.name}, {message.city}
          </p>
          <p className="text-white/60 text-[10px]">
            comprou agora
          </p>
        </div>
      </div>
    </div>
  );
}

// Mensagens de alta demanda (sem números, sem pressão exagerada)
const HIGH_DEMAND_MESSAGES = [
  "Alta demanda para este modelo e tamanho",
  "Estoque limitado para este tamanho",
  "Disponibilidade sujeita à demanda atual",
];

// Componente de Indicador de Alta Demanda
function HighDemandIndicator() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setMessageIndex((prev) => (prev + 1) % HIGH_DEMAND_MESSAGES.length);
        setIsTransitioning(false);
      }, 300);
    }, 8000); // Alterna a cada 8 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center gap-2 py-2 px-3 mb-4">
      <AlertCircle size={14} className="text-orange-400 flex-shrink-0" />
      <span 
        className={`text-xs text-orange-400/90 font-medium transition-opacity duration-300 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        {HIGH_DEMAND_MESSAGES[messageIndex]}
      </span>
    </div>
  );
}

// Componente de Carrossel de Avaliações com Loop Infinito
function ReviewsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    if (ref) {
      ref.addEventListener('scroll', checkScroll);
      return () => ref.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 290;
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      
      if (direction === 'right') {
        // Se chegou no final, volta pro início
        if (scrollLeft >= scrollWidth - clientWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      } else {
        // Se está no início, vai pro final
        if (scrollLeft <= 10) {
          scrollRef.current.scrollTo({ left: scrollWidth, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <section className="bg-gray-50 rounded-3xl p-4 border border-gray-200 mt-4">
          {/* Header com nota média */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <Star size={20} className="text-yellow-500 fill-yellow-500" />
                <span className="text-2xl font-extrabold text-gray-900">{REVIEW_STATS.averageRating}</span>
              </div>
              <span className="text-[11px] text-gray-400">({REVIEW_STATS.totalReviews} avaliações)</span>
            </div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">Avaliações reais</span>
          </div>
      
      {/* Carrossel com setas */}
      <div className="relative">
        {/* Seta Esquerda */}
        <button
          type="button"
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-white hover:text-gray-900 transition-all -ml-2 shadow-sm"
          aria-label="Avaliação anterior"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </button>

        {/* Seta Direita */}
        <button
          type="button"
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-white hover:text-gray-900 transition-all -mr-2 shadow-sm"
          aria-label="Próxima avaliação"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6"/>
          </svg>
        </button>

        {/* Comentários com scroll horizontal */}
        <div 
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto pb-2 px-4 scrollbar-hide scroll-smooth" 
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {PRODUCT_REVIEWS.map((review) => (
            <div 
              key={review.id}
              className="flex-shrink-0 w-72 bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
            >
              {/* Fotos da avaliação - grid de imagens */}
              <div className="flex gap-0.5 w-full h-28 overflow-hidden">
                {review.images.map((img, idx) => (
                  <div 
                    key={idx} 
                    className="flex-1 h-full overflow-hidden"
                    style={{ maxWidth: `${100 / review.images.length}%` }}
                  >
                    <img 
                      src={img} 
                      alt={`Avaliação de ${review.author} - foto ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="p-3">
                <div className="flex items-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={10}
                      className={star <= review.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-200"}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-700 leading-relaxed line-clamp-2 mb-2">
                  "{review.text}"
                </p>
                <p className="text-[10px] text-gray-500 font-medium">
                  {review.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Indicadores de paginação */}
      <div className="flex justify-center gap-1.5 mt-3">
        {PRODUCT_REVIEWS.map((_, idx) => (
          <div key={idx} className="w-1.5 h-1.5 rounded-full bg-gray-300" />
        ))}
      </div>
    </section>
  );
}

interface CheckoutData {
  model: string;
  modelName: string;
  size: number;
  quantity: number;
  price: number;
  image: string;
}

const formatCPF = (value: string) => {
  const numbers = value.replace(/\D/g, "").slice(0, 11);
  return numbers
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
};

const formatPhone = (value: string) => {
  const numbers = value.replace(/\D/g, "").slice(0, 11);
  if (numbers.length <= 10) {
    return numbers
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }
  return numbers
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
};

const formatCEP = (value: string) => {
  const numbers = value.replace(/\D/g, "").slice(0, 8);
  return numbers.replace(/(\d{5})(\d)/, "$1-$2");
};

// Email domains for autocomplete
const EMAIL_DOMAINS = [
  "@gmail.com",
  "@hotmail.com",
  "@outlook.com",
  "@icloud.com",
  "@yahoo.com",
  "@live.com",
];

// Email Input with Autocomplete
function EmailInput({
  id,
  label,
  value,
  onChange,
  icon: Icon,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  icon?: React.ElementType;
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const isActive = isFocused || value.length > 0;

  // Get suggestions based on current value
  const getSuggestions = () => {
    if (!value || value.includes("@")) {
      // If already has @, filter domains that match
      const atIndex = value.indexOf("@");
      if (atIndex > 0) {
        const domain = value.slice(atIndex);
        return EMAIL_DOMAINS
          .filter(d => d.startsWith(domain) && d !== domain)
          .map(d => value.slice(0, atIndex) + d);
      }
      return [];
    }
    // Show all domains as suggestions
    return EMAIL_DOMAINS.map(d => value + d);
  };

  const suggestions = getSuggestions();
  const shouldShowSuggestions = showSuggestions && suggestions.length > 0 && value.length > 0;

  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none z-10">
          <Icon size={18} />
        </div>
      )}
      <input
        id={id}
        type="email"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setShowSuggestions(true);
        }}
        onFocus={() => {
          setIsFocused(true);
          setShowSuggestions(true);
        }}
        onBlur={() => {
          setIsFocused(false);
          // Delay hiding to allow click on suggestion
          setTimeout(() => setShowSuggestions(false), 150);
        }}
        inputMode="email"
        autoComplete="off"
        className={`
          w-full h-14 rounded-2xl border-2 bg-card text-foreground text-base
          transition-all duration-200 outline-none peer
          ${Icon ? "pl-12 pr-4" : "px-4"}
          ${isActive ? "pt-5 pb-2" : "py-4"}
          ${isFocused ? "border-accent shadow-[0_0_0_3px_hsla(145,63%,42%,0.15)]" : "border-border"}
        `}
      />
      <label
        htmlFor={id}
        className={`
          absolute pointer-events-none transition-all duration-200 text-muted-foreground
          ${Icon ? "left-12" : "left-4"}
          ${isActive 
            ? "top-2 text-xs font-medium text-accent" 
            : "top-1/2 -translate-y-1/2 text-base"
          }
        `}
      >
        {label}
      </label>
      
      {/* Email Suggestions Dropdown */}
      {shouldShowSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden max-h-48 overflow-y-auto">
          {suggestions.slice(0, 5).map((suggestion, index) => (
            <button
              key={index}
              type="button"
              className="w-full px-4 py-3 text-left text-sm text-foreground hover:bg-accent/10 transition-colors border-b border-border/50 last:border-b-0"
              onMouseDown={(e) => {
                e.preventDefault();
                onChange(suggestion);
                setShowSuggestions(false);
              }}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Floating Label Input Component
function FloatingInput({
  id,
  label,
  value,
  onChange,
  type = "text",
  icon: Icon,
  required = true,
  maxLength,
  inputMode,
  autoComplete,
  disabled = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  icon?: React.ElementType;
  required?: boolean;
  maxLength?: number;
  inputMode?: "text" | "numeric" | "tel" | "email";
  autoComplete?: string;
  disabled?: boolean;
}) {
  const [isFocused, setIsFocused] = useState(false);
  const isActive = isFocused || value.length > 0;

  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none z-10">
          <Icon size={18} />
        </div>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        required={required}
        maxLength={maxLength}
        inputMode={inputMode}
        autoComplete={autoComplete}
        disabled={disabled}
        className={`
          w-full h-14 rounded-2xl border-2 bg-card text-foreground text-base
          transition-all duration-200 outline-none peer
          ${Icon ? "pl-12 pr-4" : "px-4"}
          ${isActive ? "pt-5 pb-2" : "py-4"}
          ${isFocused ? "border-accent shadow-[0_0_0_3px_hsla(145,63%,42%,0.15)]" : "border-border"}
          ${disabled ? "opacity-60 cursor-not-allowed bg-muted" : ""}
        `}
      />
      <label
        htmlFor={id}
        className={`
          absolute pointer-events-none transition-all duration-200 text-muted-foreground
          ${Icon ? "left-12" : "left-4"}
          ${isActive 
            ? "top-2 text-xs font-medium text-accent" 
            : "top-1/2 -translate-y-1/2 text-base"
          }
        `}
      >
        {label}
      </label>
    </div>
  );
}

export default function TenisCheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const checkoutData = location.state as CheckoutData | null;

  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  const [selectedShipping, setSelectedShipping] = useState<"free" | "express" | "capitals" | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    email: "",
    cep: "",
    rua: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    estado: "",
  });

  const [cepLoading, setCepLoading] = useState(false);
  const [cepFound, setCepFound] = useState(false);


  // Redirect if no checkout data
  useEffect(() => {
    if (!checkoutData) {
      navigate("/produto/tenis-corrida-carbon");
      return;
    }

    // TikTok Pixel - InitiateCheckout
    tiktokPixel.trackInitiateCheckout({
      contents: [{
        content_id: "TENIS-CARBON-30",
        content_type: "product",
        content_name: `Tênis Carbon 3.0 - ${checkoutData.modelName}`,
        content_category: "Tênis de Corrida",
        price: checkoutData.price,
        brand: "RAVR Road",
        num_items: checkoutData.quantity,
      }],
      value: checkoutData.price,
      currency: "BRL",
      description: `Checkout iniciado - Tam. ${checkoutData.size}`,
    });
  }, [checkoutData, navigate]);


  const handleInputChange = (field: string, value: string) => {
    let formattedValue = value;

    if (field === "cpf") {
      formattedValue = formatCPF(value);
    } else if (field === "telefone") {
      formattedValue = formatPhone(value);
    } else if (field === "cep") {
      formattedValue = formatCEP(value);
      setCepFound(false);
    }

    setFormData((prev) => ({ ...prev, [field]: formattedValue }));
  };

  const fetchAddress = useCallback(async (cep: string) => {
    const cleanCep = cep.replace(/\D/g, "");
    if (!/^\d{8}$/.test(cleanCep)) return;

    setCepLoading(true);
    setCepFound(false);

    const applyAddress = (addr: {
      rua?: string;
      bairro?: string;
      cidade?: string;
      estado?: string;
    }) => {
      const rua = addr.rua ?? "";
      const bairro = addr.bairro ?? "";
      const cidade = addr.cidade ?? "";
      const estado = addr.estado ?? "";

      setFormData((prev) => ({
        ...prev,
        rua,
        bairro,
        cidade,
        estado,
      }));

      setCepFound(Boolean(rua || bairro || cidade || estado));
    };

    try {
      // 1) ViaCEP (principal)
      const viaCepResponse = await fetch(
        `https://viacep.com.br/ws/${cleanCep}/json/`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (viaCepResponse.ok) {
        const data: any = await viaCepResponse.json();
        if (!data?.erro) {
          applyAddress({
            rua: data?.logradouro,
            bairro: data?.bairro,
            cidade: data?.localidade,
            estado: data?.uf,
          });
          return;
        }
      }

      // 2) BrasilAPI (fallback)
      const brasilApiResponse = await fetch(
        `https://brasilapi.com.br/api/cep/v2/${cleanCep}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!brasilApiResponse.ok) {
        throw new Error("CEP não encontrado");
      }

      const data: any = await brasilApiResponse.json();
      applyAddress({
        rua: data?.street,
        bairro: data?.neighborhood,
        cidade: data?.city,
        estado: data?.state,
      });
    } catch (error) {
      console.error("Erro ao buscar CEP:", error);
      setCepFound(false);
    } finally {
      setCepLoading(false);
    }
  }, []);


  // Trigger CEP search when CEP is complete
  useEffect(() => {
    const cleanCep = formData.cep.replace(/\D/g, "");
    if (cleanCep.length === 8) {
      const timeoutId = setTimeout(() => {
        fetchAddress(formData.cep);
      }, 300);
      return () => clearTimeout(timeoutId);
    }
  }, [formData.cep, fetchAddress]);

  // Verifica se dados pessoais + endereço estão preenchidos (para exibir frete)
  const isAddressComplete = () => {
    return (
      formData.nome.trim().length >= 3 &&
      formData.cpf.replace(/\D/g, "").length === 11 &&
      formData.telefone.replace(/\D/g, "").length >= 10 &&
      formData.email.includes("@") &&
      formData.cep.replace(/\D/g, "").length === 8 &&
      formData.rua.trim().length >= 3 &&
      formData.numero.trim().length >= 1 &&
      formData.bairro.trim().length >= 2 &&
      formData.cidade.trim().length >= 2 &&
      formData.estado.trim().length === 2 &&
      cepFound
    );
  };

  const isFormValid = () => {
    return isAddressComplete() && selectedShipping !== null;
  };

  // Calcula valor do frete selecionado
  const getShippingPrice = () => {
    if (selectedShipping === "express") return 12.90;
    if (selectedShipping === "capitals") return 29.90;
    return 0;
  };

  // Calcula valor total
  const getTotalPrice = () => {
    if (!checkoutData) return 0;
    return checkoutData.price + getShippingPrice();
  };

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid() || !checkoutData) return;

    setIsLoading(true);
    
    try {
      const response = await createPixPayment({
        amount: Math.round(getTotalPrice() * 100), // converter para centavos
        customer: {
          name: formData.nome,
          email: formData.email,
          phone: formData.telefone,
          cpf: formData.cpf,
        },
        shipping: {
          street: formData.rua,
          number: formData.numero,
          complement: formData.complemento || undefined,
          neighborhood: formData.bairro,
          city: formData.cidade,
          state: formData.estado,
          zipCode: formData.cep,
        },
        items: [{
          title: `Tênis Carbon 3.0 - ${checkoutData.modelName} - Tam. ${checkoutData.size}`,
          unitPrice: Math.round(checkoutData.price * 100),
          quantity: checkoutData.quantity,
        }],
        shippingFee: Math.round(getShippingPrice() * 100),
      });

      if (response.success && response.transactionId) {
        // Redirecionar para página de pagamento PIX
        navigate("/pagamento/pix", {
          state: {
            transactionId: response.transactionId,
            qrCode: response.qrCode,
            copyPaste: response.copyPaste,
            amount: response.amount,
            expiresAt: response.expiresAt,
          },
        });
      } else {
        toast({
          title: "Erro no pagamento",
          description: response.error || "Não foi possível gerar o pagamento. Tente novamente.",
          variant: "destructive",
        });
        setIsLoading(false);
      }
    } catch (error: any) {
      console.error("Erro ao processar pagamento:", error);
      toast({
        title: "Erro",
        description: "Ocorreu um erro ao processar o pagamento. Tente novamente.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  if (!checkoutData) {
    return null;
  }

  const installmentPrice = (getTotalPrice() / 12).toFixed(2);

  return (
    <div className="min-h-screen bg-white">
      {/* Header Minimalista */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
          <img 
            src={logoMaxRunner} 
            alt="Max Runner" 
            className="h-[85px] w-auto object-contain pointer-events-none select-none"
          />
          <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1.5 border border-gray-200">
            <div className="w-4 h-4 rounded-full bg-accent/20 flex items-center justify-center">
              <Lock size={10} className="text-accent" />
            </div>
            <span className="text-gray-700 text-xs font-medium">Ambiente seguro</span>
          </div>
        </div>
      </header>

      {/* Banner de Segurança */}
      <div className="w-full bg-green-50 border-b border-green-100">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-center gap-2">
          <Lock size={14} className="text-gray-600" />
          <span className="text-sm text-gray-700 font-medium">Checkout seguro e criptografado</span>
        </div>
      </div>

      <main className="max-w-lg mx-auto px-4 py-6 pb-32">
        {/* Resumo do Pedido - Compacto */}
        <section className="bg-gray-50 rounded-3xl p-4 mb-3 border border-gray-200">
          <div className="flex gap-4 items-center">
            <div className="relative">
              <img 
                src={checkoutData.image} 
                alt="Tênis Carbon 3.0" 
                className="w-20 h-20 object-cover rounded-2xl bg-gray-100"
              />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                {checkoutData.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900 leading-tight truncate">
                Tênis Carbon 3.0
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {checkoutData.modelName} • Tam. {checkoutData.size}
              </p>
              <p className="text-lg font-bold text-accent mt-1">
                R$ {checkoutData.price.toFixed(2).replace(".", ",")}
              </p>
            </div>
          </div>
        </section>

        {/* Indicador de Alta Demanda */}
        <HighDemandIndicator />

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Dados Pessoais */}
          <section className="bg-card rounded-3xl p-5 shadow-xl">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center">
                <User size={16} className="text-accent" />
              </div>
              <h2 className="text-base font-semibold text-foreground">Seus dados</h2>
            </div>
            
            <div className="space-y-4">
              <FloatingInput
                id="nome"
                label="Nome completo"
                value={formData.nome}
                onChange={(v) => handleInputChange("nome", v)}
                icon={User}
                autoComplete="name"
              />

              <FloatingInput
                id="cpf"
                label="CPF"
                value={formData.cpf}
                onChange={(v) => handleInputChange("cpf", v)}
                icon={Hash}
                inputMode="numeric"
                maxLength={14}
              />

              <FloatingInput
                id="telefone"
                label="Telefone"
                value={formData.telefone}
                onChange={(v) => handleInputChange("telefone", v)}
                icon={Phone}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={15}
              />

              <EmailInput
                id="email"
                label="E-mail"
                value={formData.email}
                onChange={(v) => handleInputChange("email", v)}
                icon={Mail}
              />
            </div>
          </section>

          {/* Endereço de Entrega */}
          <section className="bg-card rounded-3xl p-5 shadow-xl">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center">
                <MapPin size={16} className="text-accent" />
              </div>
              <h2 className="text-base font-semibold text-foreground">Endereço de entrega</h2>
            </div>
            
            <div className="space-y-4">
              {/* CEP com Loading */}
              <div className="relative">
                <FloatingInput
                  id="cep"
                  label="CEP"
                  value={formData.cep}
                  onChange={(v) => handleInputChange("cep", v)}
                  icon={MapPin}
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={9}
                />
                {cepLoading && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
                {cepFound && !cepLoading && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                    <CheckCircle size={16} className="text-accent" />
                    <span className="text-xs text-accent font-medium">Endereço identificado</span>
                  </div>
                )}
              </div>

              <FloatingInput
                id="rua"
                label="Rua / Avenida"
                value={formData.rua}
                onChange={(v) => handleInputChange("rua", v)}
                icon={Home}
                autoComplete="street-address"
              />

              <div className="grid grid-cols-5 gap-3">
                <div className="col-span-2">
                  <FloatingInput
                    id="numero"
                    label="Número"
                    value={formData.numero}
                    onChange={(v) => handleInputChange("numero", v)}
                    inputMode="numeric"
                  />
                </div>
                <div className="col-span-3">
                  <FloatingInput
                    id="complemento"
                    label="Complemento"
                    value={formData.complemento}
                    onChange={(v) => handleInputChange("complemento", v)}
                    required={false}
                  />
                </div>
              </div>

              <FloatingInput
                id="bairro"
                label="Bairro"
                value={formData.bairro}
                onChange={(v) => handleInputChange("bairro", v)}
                icon={Building2}
              />

              <div className="grid grid-cols-4 gap-3">
                <div className="col-span-3">
                  <FloatingInput
                    id="cidade"
                    label="Cidade"
                    value={formData.cidade}
                    onChange={(v) => handleInputChange("cidade", v)}
                  />
                </div>
                <div>
                  <FloatingInput
                    id="estado"
                    label="UF"
                    value={formData.estado}
                    onChange={(v) => handleInputChange("estado", v.toUpperCase())}
                    maxLength={2}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Seção de Frete - Aparece apenas após dados + endereço válidos */}
          {isAddressComplete() && (
            <section className="bg-card rounded-3xl p-5 shadow-xl">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Truck size={16} className="text-accent" />
                </div>
                <h2 className="text-base font-semibold text-foreground">Opções de entrega</h2>
              </div>
              
              <div className="space-y-3">
                {/* Frete Grátis */}
                <button
                  type="button"
                  onClick={() => setSelectedShipping("free")}
                  className={`
                    w-full p-4 rounded-2xl border-2 transition-all duration-200
                    ${selectedShipping === "free"
                      ? "border-accent bg-accent/5 shadow-[0_0_0_3px_hsla(145,63%,42%,0.15)]"
                      : "border-border hover:border-muted-foreground/30"
                    }
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-12 h-12 rounded-2xl flex items-center justify-center transition-colors
                      ${selectedShipping === "free" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}
                    `}>
                      <Truck size={22} />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-foreground">Frete grátis</p>
                        <span className="text-[10px] font-bold bg-accent/20 text-accent px-1.5 py-0.5 rounded-full">
                          GRÁTIS
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">8 a 12 dias úteis</p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-bold text-accent">R$ 0,00</p>
                    </div>
                  </div>
                </button>

                {/* Frete Expresso */}
                <button
                  type="button"
                  onClick={() => setSelectedShipping("express")}
                  className={`
                    w-full p-4 rounded-2xl border-2 transition-all duration-200
                    ${selectedShipping === "express"
                      ? "border-accent bg-accent/5 shadow-[0_0_0_3px_hsla(145,63%,42%,0.15)]"
                      : "border-border hover:border-muted-foreground/30"
                    }
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-12 h-12 rounded-2xl flex items-center justify-center transition-colors
                      ${selectedShipping === "express" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}
                    `}>
                      <Zap size={22} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-foreground">Frete expresso</p>
                      <p className="text-xs text-muted-foreground">3 a 6 dias úteis</p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-bold text-foreground">R$ 12,90</p>
                    </div>
                  </div>
                </button>

                {/* Entrega para Capitais */}
                <button
                  type="button"
                  onClick={() => setSelectedShipping("capitals")}
                  className={`
                    w-full p-4 rounded-2xl border-2 transition-all duration-200
                    ${selectedShipping === "capitals"
                      ? "border-accent bg-accent/5 shadow-[0_0_0_3px_hsla(145,63%,42%,0.15)]"
                      : "border-border hover:border-muted-foreground/30"
                    }
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-12 h-12 rounded-2xl flex items-center justify-center transition-colors
                      ${selectedShipping === "capitals" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}
                    `}>
                      <MapPin size={22} />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-foreground">Entrega para capitais</p>
                      </div>
                      <p className="text-xs text-muted-foreground">1 a 2 dias úteis</p>
                      <p className="text-[10px] text-muted-foreground/70 mt-0.5">Válido apenas para capitais do Brasil</p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-bold text-foreground">R$ 29,90</p>
                    </div>
                  </div>
                </button>
              </div>
            </section>
          )}

          {/* Pagamento */}
          <section className="bg-card rounded-3xl p-5 shadow-xl">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center">
                <CreditCard size={16} className="text-accent" />
              </div>
              <h2 className="text-base font-semibold text-foreground">Pagamento</h2>
            </div>
            
            <div className="space-y-3">
              {/* PIX - Prioridade */}
              <button
                type="button"
                onClick={() => setPaymentMethod("pix")}
                className={`
                  w-full p-4 rounded-2xl border-2 transition-all duration-200
                  ${paymentMethod === "pix"
                    ? "border-accent bg-accent/5 shadow-[0_0_0_3px_hsla(145,63%,42%,0.15)]"
                    : "border-border hover:border-muted-foreground/30"
                  }
                `}
              >
                <div className="flex items-center gap-4">
                  <div className={`
                    w-12 h-12 rounded-2xl flex items-center justify-center transition-colors
                    ${paymentMethod === "pix" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}
                  `}>
                    <QrCode size={22} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground">PIX</p>
                      <span className="text-[10px] font-bold bg-accent/20 text-accent px-1.5 py-0.5 rounded-full">
                        RECOMENDADO
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Aprovação instantânea</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Aprovação instantânea • Sem taxas adicionais</p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-bold text-accent">
                      R$ {getTotalPrice().toFixed(2).replace(".", ",")}
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </section>

          {/* Selos de Confiança */}
          <div className="flex justify-center gap-8 py-2 mt-1">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-accent/15 flex items-center justify-center mb-2 border border-accent/30">
                <ShieldCheck size={26} className="text-accent" />
              </div>
              <span className="text-xs text-gray-600 leading-tight font-medium">Pagamento<br/>seguro</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-accent/15 flex items-center justify-center mb-2 border border-accent/30">
                <PackageCheck size={26} className="text-accent" />
              </div>
              <span className="text-xs text-gray-600 leading-tight font-medium">Frete<br/>garantido</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-accent/15 flex items-center justify-center mb-2 border border-accent/30">
                <Award size={26} className="text-accent" />
              </div>
              <span className="text-xs text-gray-600 leading-tight font-medium">Garantia<br/>90 dias</span>
            </div>
          </div>

          {/* Avaliações do Produto - Rodapé com Loop */}
          <ReviewsCarousel />
        </form>
      </main>

      {/* Footer do site */}
      <div className="pb-24">
        <Footer />
      </div>

      {/* Botão Fixo no Rodapé */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-200 p-4 z-50">
        <div className="max-w-lg mx-auto">
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={!isFormValid() || isLoading}
            className={`
              w-full h-14 rounded-2xl font-semibold text-base flex items-center justify-center gap-2
              transition-all duration-200 shadow-lg
              ${isFormValid() && !isLoading
                ? "bg-accent text-accent-foreground hover:brightness-110 shadow-accent/30"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }
            `}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Lock size={18} />
                Pagar com segurança
              </>
            )}
          </button>
          {!isFormValid() && (
            <p className="text-xs text-gray-400 text-center mt-2">
              Preencha todos os campos para continuar
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
