import { Link } from "react-router-dom";
import { Shield, Lock } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Grid principal - Mobile first */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Institucional */}
          <div>
            <h3 className="font-semibold text-base mb-4 text-foreground">
              Institucional
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link 
                  to="/politica-privacidade" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link 
                  to="/termos-de-uso" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link 
                  to="/politica-envio" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Política de Envio
                </Link>
              </li>
              <li>
                <Link 
                  to="/politica-reembolso" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Política de Reembolso
                </Link>
              </li>
              <li>
                <Link 
                  to="/trocas-devolucoes" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Trocas e Devoluções
                </Link>
              </li>
            </ul>
          </div>

          {/* Atendimento */}
          <div>
            <h3 className="font-semibold text-base mb-4 text-foreground">
              Atendimento
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link 
                  to="/contato" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Fale Conosco
                </Link>
              </li>
              <li className="text-muted-foreground">
                <span className="block">E-mail:</span>
                <a 
                  href="mailto:contato@maxrunner.com.br" 
                  className="hover:text-primary transition-colors"
                >
                  contato@maxrunner.com.br
                </a>
              </li>
              <li className="text-muted-foreground">
                <span className="block">Horário:</span>
                <span>Seg a Sex: 8h às 18h</span>
              </li>
            </ul>
          </div>

          {/* Segurança */}
          <div>
            <h3 className="font-semibold text-base mb-4 text-foreground">
              Segurança
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-5 h-5 text-green-500" />
                <span>Site 100% Seguro</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Lock className="w-5 h-5 text-green-500" />
                <span>Conexão Criptografada (SSL)</span>
              </div>
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 mt-4">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-green-600 font-medium">
                    Ambiente Protegido
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Seus dados são protegidos com criptografia de ponta a ponta.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border mt-8 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Texto institucional */}
            <div className="text-center md:text-left">
              <p className="text-sm font-medium text-foreground">
                Max Runner
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Plataforma segura de compras online. Tênis de alta performance com garantia e procedência.
              </p>
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <p className="text-xs text-muted-foreground">
                © {currentYear} Max Runner. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
