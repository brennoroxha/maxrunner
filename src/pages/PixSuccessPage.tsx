import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle, Package, Home } from "lucide-react";
import logoMaxRunner from "@/assets/logo-max-runner-xl.png";
import { useEffect, useRef } from "react";
import { tiktokPixel } from "@/hooks/useTikTokPixel";

interface SuccessData {
  transactionId: string;
  amount: number;
  productName?: string;
  modelName?: string;
  size?: number;
}

export default function PixSuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const successData = location.state as SuccessData | null;
  const hasTrackedPurchase = useRef(false);

  useEffect(() => {
    if (!successData) {
      navigate("/");
      return;
    }

    // TikTok Pixel - Purchase (apenas uma vez)
    if (!hasTrackedPurchase.current) {
      hasTrackedPurchase.current = true;
      
      const amountInReais = successData.amount / 100;
      
      tiktokPixel.trackPurchase({
        contents: [{
          content_id: "TENIS-CARBON-30",
          content_type: "product",
          content_name: successData.productName || "Tênis Carbon 3.0",
          content_category: "Tênis de Corrida",
          price: amountInReais,
          brand: "RAVR Road",
          num_items: 1,
        }],
        value: amountInReais,
        currency: "BRL",
        description: `Compra realizada - ${successData.transactionId}`,
      });
    }
  }, [successData, navigate]);

  if (!successData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="bg-black border-b border-white/10">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-center">
          <img
            src={logoMaxRunner}
            alt="Max Runner"
            className="h-[70px] w-auto object-contain"
          />
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-8">
        {/* Ícone de sucesso */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6 animate-pulse">
            <CheckCircle size={48} className="text-accent" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">
            Pagamento Confirmado!
          </h1>
          <p className="text-white/60 text-lg">
            Seu pedido foi aprovado com sucesso
          </p>
        </div>

        {/* Detalhes do pedido */}
        <div className="bg-white/5 rounded-2xl p-6 mb-6 border border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <Package size={24} className="text-accent" />
            <h2 className="text-lg font-semibold text-white">
              Detalhes do Pedido
            </h2>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-white/10">
              <span className="text-white/60">Número do pedido</span>
              <span className="text-white font-mono">
                #{successData.transactionId}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/10">
              <span className="text-white/60">Valor pago</span>
              <span className="text-accent font-bold text-lg">
                R$ {(successData.amount / 100).toFixed(2).replace(".", ",")}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-white/60">Status</span>
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium">
                Aprovado
              </span>
            </div>
          </div>
        </div>

        {/* Próximos passos */}
        <div className="bg-white/5 rounded-2xl p-6 mb-6 border border-white/10">
          <h3 className="text-white font-semibold mb-4">Próximos passos:</h3>
          <ol className="space-y-3 text-white/70">
            <li className="flex gap-3">
              <span className="text-accent font-bold">1.</span>
              <span>
                Você receberá um e-mail com a confirmação do pedido
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent font-bold">2.</span>
              <span>
                Seu pedido será preparado e enviado em até 24h úteis
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent font-bold">3.</span>
              <span>
                Você receberá o código de rastreio por e-mail
              </span>
            </li>
          </ol>
        </div>

        {/* Botão voltar */}
        <button
          onClick={() => navigate("/")}
          className="w-full py-4 rounded-2xl bg-accent text-accent-foreground font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Home size={20} />
          Voltar à Loja
        </button>

        {/* Mensagem de suporte */}
        <p className="text-white/40 text-sm text-center mt-6">
          Dúvidas? Entre em contato conosco pelo WhatsApp
        </p>
      </main>
    </div>
  );
}
