import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle, Package, Mail, Truck, ShieldCheck, Home } from "lucide-react";
import logoMaxRunner from "@/assets/logo-max-runner-transparent.png";
import { useEffect, useRef } from "react";
import { tiktokPixel } from "@/hooks/useTikTokPixel";

interface ConfirmationData {
  transactionId: string;
  amount: number;
  productName?: string;
  modelName?: string;
  size?: number;
}

export default function PaymentConfirmationPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const confirmationData = location.state as ConfirmationData | null;
  const hasTrackedPurchase = useRef(false);

  useEffect(() => {
    // Bloquear acesso direto sem dados válidos
    if (!confirmationData) {
      navigate("/");
      return;
    }

    // TikTok Pixel - Purchase (apenas uma vez)
    if (!hasTrackedPurchase.current) {
      hasTrackedPurchase.current = true;
      
      const amountInReais = confirmationData.amount / 100;
      
      tiktokPixel.trackPurchase({
        contents: [{
          content_id: "TENIS-CARBON-30",
          content_type: "product",
          content_name: confirmationData.productName || "Tênis Carbon 3.0",
          content_category: "Tênis de Corrida",
          price: amountInReais,
          brand: "RAVR Road",
          num_items: 1,
        }],
        value: amountInReais,
        currency: "BRL",
        description: `Compra realizada - ${confirmationData.transactionId}`,
      });
    }
  }, [confirmationData, navigate]);

  // Não renderizar se não houver dados válidos
  if (!confirmationData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header limpo - apenas logo */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-lg mx-auto px-4 py-5 flex items-center justify-center">
          <img
            src={logoMaxRunner}
            alt="Max Runner"
            className="h-[80px] w-auto object-contain pointer-events-none select-none"
          />
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-10">
        {/* Ícone de sucesso principal */}
        <div className="text-center mb-10">
          <div className="relative w-28 h-28 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full bg-accent/20 animate-ping" />
            <div className="relative w-full h-full rounded-full bg-accent/10 flex items-center justify-center border-2 border-accent/30">
              <CheckCircle size={52} className="text-accent" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            Pagamento confirmado com sucesso!
          </h1>
          <p className="text-gray-500 text-base">
            Pedido #{confirmationData.transactionId}
          </p>
        </div>

        {/* Mensagem de agradecimento */}
        <div className="bg-white rounded-3xl p-6 mb-5 shadow-sm border border-gray-100">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Package size={22} className="text-accent" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Obrigado pela sua compra!
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Seu pedido foi confirmado e está sendo processado. 
                Em breve você receberá no e-mail cadastrado:
              </p>
              <ul className="mt-3 space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-accent flex-shrink-0" />
                  <span>Detalhes do pedido</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-accent flex-shrink-0" />
                  <span>Confirmação de pagamento</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-accent flex-shrink-0" />
                  <span>Código de rastreio</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Orientação ao cliente */}
        <div className="bg-accent/5 rounded-2xl p-5 mb-6 border border-accent/20">
          <div className="flex items-center gap-3">
            <Mail size={20} className="text-accent" />
            <div>
              <p className="text-sm font-medium text-gray-800">
                Fique atento ao seu e-mail
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                O código de rastreio será enviado assim que o pedido for despachado
              </p>
            </div>
          </div>
        </div>

        {/* Elementos de confiança */}
        <div className="flex justify-center gap-6 py-5 mb-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2">
              <CheckCircle size={22} className="text-accent" />
            </div>
            <span className="text-[11px] text-gray-500 leading-tight font-medium">
              Pagamento<br/>confirmado
            </span>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2">
              <Truck size={22} className="text-accent" />
            </div>
            <span className="text-[11px] text-gray-500 leading-tight font-medium">
              Pedido<br/>processado
            </span>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2">
              <ShieldCheck size={22} className="text-accent" />
            </div>
            <span className="text-[11px] text-gray-500 leading-tight font-medium">
              Compra<br/>segura
            </span>
          </div>
        </div>

        {/* Valor pago */}
        <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm">Valor pago</span>
            <span className="text-xl font-bold text-accent">
              R$ {(confirmationData.amount / 100).toFixed(2).replace(".", ",")}
            </span>
          </div>
        </div>

        {/* Botão voltar à loja */}
        <button
          onClick={() => navigate("/")}
          className="w-full py-4 rounded-2xl bg-gray-900 text-white font-semibold text-base flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
        >
          <Home size={18} />
          Voltar para a loja
        </button>

        {/* Rodapé discreto */}
        <p className="text-gray-400 text-xs text-center mt-8">
          Dúvidas? Entre em contato conosco pelo WhatsApp
        </p>
      </main>
    </div>
  );
}
