import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Copy, CheckCircle, Clock, QrCode, Loader2 } from "lucide-react";
import * as QRCodeLib from "qrcode";
import { checkPixStatus } from "@/services/pixStatus";
import logoMaxRunner from "@/assets/logo-max-runner-xl.png";

interface PixData {
  transactionId: string;
  qrCode?: string;
  copyPaste?: string;
  amount: number;
  expiresAt?: string;
}

const POLLING_INTERVAL = 5000; // 5 segundos

export default function PixPaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const pixData = location.state as PixData | null;
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutos em segundos
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);
  const pollingRef = useRef<NodeJS.Timeout | null>(null);

  const checkPaymentStatus = useCallback(async () => {
    if (!pixData?.transactionId) return;

    try {
      setIsCheckingStatus(true);
      const response = await checkPixStatus(pixData.transactionId);

      if (response.success && response.status === "paid") {
        // Pagamento confirmado! Redirecionar para sucesso
        if (pollingRef.current) {
          clearInterval(pollingRef.current);
        }
        navigate("/pagamento/confirmado", {
          state: {
            transactionId: pixData.transactionId,
            amount: response.amount || pixData.amount,
          },
        });
      }
    } catch (error) {
      console.error("Erro ao verificar status:", error);
    } finally {
      setIsCheckingStatus(false);
    }
  }, [pixData?.transactionId, pixData?.amount, navigate]);

  useEffect(() => {
    if (!pixData) {
      navigate("/");
      return;
    }

    // Timer de expiração
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Iniciar polling para verificar status do pagamento
    checkPaymentStatus(); // Verificar imediatamente
    pollingRef.current = setInterval(checkPaymentStatus, POLLING_INTERVAL);

    return () => {
      clearInterval(timer);
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
      }
    };
  }, [pixData, navigate, checkPaymentStatus]);

  useEffect(() => {
    let cancelled = false;

    const code = pixData?.copyPaste;
    if (!code) {
      setQrDataUrl(null);
      return;
    }

    QRCodeLib.toDataURL(code, { width: 256, margin: 1 })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl(null);
      });

    return () => {
      cancelled = true;
    };
  }, [pixData?.copyPaste]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleCopy = async () => {
    if (pixData?.copyPaste) {
      await navigator.clipboard.writeText(pixData.copyPaste);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  if (!pixData) {
    return null;
  }

  const qrSrc = pixData.qrCode
    ? pixData.qrCode.startsWith("data:") || pixData.qrCode.startsWith("http")
      ? pixData.qrCode
      : `data:image/png;base64,${pixData.qrCode}`
    : qrDataUrl;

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
        {/* Status */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
            <QrCode size={32} className="text-accent" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Pagamento via PIX</h1>
          <p className="text-white/60">Escaneie o QR Code ou copie o código para pagar</p>
        </div>

        {/* Timer */}
        <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-4 mb-6 flex items-center justify-center gap-3">
          <Clock size={20} className="text-orange-400" />
          <span className="text-orange-400 font-medium">
            Expira em: <span className="font-bold">{formatTime(timeLeft)}</span>
          </span>
        </div>

        {/* Valor */}
        <div className="bg-white/5 rounded-2xl p-4 mb-6 text-center">
          <p className="text-white/60 text-sm mb-1">Valor a pagar</p>
          <p className="text-3xl font-bold text-accent">
            R$ {(pixData.amount / 100).toFixed(2).replace(".", ",")}
          </p>
        </div>

        {/* QR Code */}
        {qrSrc && (
          <div className="bg-white rounded-2xl p-6 mb-6 flex items-center justify-center">
            <img 
              src={qrSrc}
              alt="QR Code PIX"
              className="w-64 h-64"
            />
          </div>
        )}

        {/* Código Copia e Cola */}
        {pixData.copyPaste && (
          <div className="mb-6">
            <p className="text-white/60 text-sm mb-2 text-center">Código PIX Copia e Cola</p>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <p className="text-white/80 text-xs break-all mb-4 font-mono">
                {pixData.copyPaste}
              </p>
              <button
                onClick={handleCopy}
                className={`
                  w-full py-3 rounded-xl font-semibold text-base flex items-center justify-center gap-2
                  transition-all duration-200
                  ${copied 
                    ? "bg-accent text-accent-foreground" 
                    : "bg-white/10 text-white hover:bg-white/20"
                  }
                `}
              >
                {copied ? (
                  <>
                    <CheckCircle size={18} />
                    Copiado!
                  </>
                ) : (
                  <>
                    <Copy size={18} />
                    Copiar código PIX
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Instruções */}
        <div className="bg-white/5 rounded-2xl p-4">
          <h3 className="text-white font-semibold mb-3">Como pagar:</h3>
          <ol className="space-y-2 text-white/70 text-sm">
            <li className="flex gap-2">
              <span className="text-accent font-bold">1.</span>
              Abra o app do seu banco
            </li>
            <li className="flex gap-2">
              <span className="text-accent font-bold">2.</span>
              Escolha pagar com PIX
            </li>
            <li className="flex gap-2">
              <span className="text-accent font-bold">3.</span>
              Escaneie o QR Code ou cole o código
            </li>
            <li className="flex gap-2">
              <span className="text-accent font-bold">4.</span>
              Confirme o pagamento
            </li>
          </ol>
        </div>

        {/* Indicador de verificação */}
        <div className="flex items-center justify-center gap-2 mt-6 mb-2">
          {isCheckingStatus ? (
            <Loader2 size={14} className="text-accent animate-spin" />
          ) : (
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          )}
          <span className="text-white/40 text-xs">
            Verificando pagamento automaticamente...
          </span>
        </div>

        {/* ID da transação */}
        <p className="text-white/30 text-xs text-center">
          ID: {pixData.transactionId}
        </p>
      </main>
    </div>
  );
}
