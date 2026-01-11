import { useState } from "react";
import { 
  Search, 
  Menu, 
  Home, 
  LayoutGrid, 
  Shield, 
  Truck, 
  RefreshCcw, 
  ArrowLeftRight, 
  FileText, 
  MessageCircle,
  ShoppingCart
} from "lucide-react";
import { Link } from "react-router-dom";
import logoImage from "@/assets/logo-max-runner.png";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const menuItems = [
  { label: "Página Inicial", path: "/", icon: Home },
  { label: "Catálogo", path: "/#catalogo", icon: LayoutGrid },
  { label: "Política de Privacidade", path: "/politica-privacidade", icon: Shield },
  { label: "Política de Envio", path: "/politica-envio", icon: Truck },
  { label: "Política de Reembolso", path: "/politica-reembolso", icon: RefreshCcw },
  { label: "Trocas e Devoluções", path: "/trocas-devolucoes", icon: ArrowLeftRight },
  { label: "Termos de Uso", path: "/termos-de-uso", icon: FileText },
  { label: "Contato", path: "/contato", icon: MessageCircle },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black sticky top-0 z-50 shadow-sm">
      {/* Linha principal: Menu + Logo centralizada */}
      <div className="max-w-5xl mx-auto px-4 h-24 flex items-center">
        {/* Menu Hamburger - Esquerda */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <button 
              className="p-2 text-primary-foreground/90 hover:text-primary-foreground hover:bg-white/10 rounded-md transition-colors"
              aria-label="Abrir menu"
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>
          </SheetTrigger>
          <SheetContent 
            side="left" 
            className="w-[280px] sm:w-[300px] p-0 border-r-0 pt-14"
          >
            {/* Navegação */}
            <nav className="py-2">
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <SheetClose asChild key={item.path}>
                    <Link
                      to={item.path}
                      className="flex items-center gap-4 px-5 py-3.5 text-[15px] text-foreground/85 hover:text-foreground hover:bg-muted/50 transition-all duration-200"
                      onClick={() => setIsOpen(false)}
                    >
                      <IconComponent 
                        size={18} 
                        strokeWidth={1.4} 
                        className="text-muted-foreground/60 flex-shrink-0" 
                      />
                      <span className="font-normal tracking-tight">{item.label}</span>
                    </Link>
                  </SheetClose>
                );
              })}
            </nav>
          </SheetContent>
        </Sheet>

        {/* Logo - Centralizada */}
        <div className="flex-1 flex justify-center">
          <Link to="/">
            <img 
              src={logoImage} 
              alt="Max Runner"
              className="h-36 w-auto"
            />
          </Link>
        </div>

        {/* Espaço para balancear o menu */}
        <div className="w-10"></div>
      </div>

      {/* Linha da busca com ícones */}
      <div className="max-w-5xl mx-auto px-4 pb-3">
        <div className="flex items-center gap-3">
          {/* Barra de busca */}
          <div className="relative flex-1">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 pointer-events-none">
              <Search size={16} strokeWidth={1.5} />
            </div>
            <input
              type="text"
              placeholder="Buscar produtos..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-white/95 border-0 focus:outline-none focus:ring-2 focus:ring-white/40 placeholder:text-muted-foreground/50"
            />
          </div>

          {/* Ícone de Contato */}
          <Link 
            to="/contato"
            className="p-2 text-primary-foreground hover:bg-white/10 rounded-md transition-colors"
            aria-label="Contato"
          >
            <MessageCircle size={22} strokeWidth={1.5} />
          </Link>

          {/* Ícone de Carrinho */}
          <button 
            className="p-2 text-primary-foreground hover:bg-white/10 rounded-md transition-colors"
            aria-label="Carrinho"
          >
            <ShoppingCart size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
