import { useEffect, useState, useCallback } from "react";
import { AlertTriangle } from "lucide-react";

interface ExitIntentModalProps {
  enabled?: boolean;
}

const SESSION_KEY = "exit_intent_shown_tenis";

export function ExitIntentModal({ enabled = true }: ExitIntentModalProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<(() => void) | null>(null);

  const hasShownThisSession = useCallback(() => {
    return sessionStorage.getItem(SESSION_KEY) === "true";
  }, []);

  const markAsShown = useCallback(() => {
    sessionStorage.setItem(SESSION_KEY, "true");
  }, []);

  const handleStay = useCallback(() => {
    setIsVisible(false);
    setPendingNavigation(null);
  }, []);

  const handleLeave = useCallback(() => {
    setIsVisible(false);
    markAsShown();
    
    if (pendingNavigation) {
      pendingNavigation();
    } else {
      // Allow natural back navigation
      window.history.back();
    }
  }, [pendingNavigation, markAsShown]);

  useEffect(() => {
    if (!enabled) return;

    // Push a state to detect back button
    const currentPath = window.location.pathname;
    window.history.pushState({ exitIntentGuard: true }, "", currentPath);

    const handlePopState = (event: PopStateEvent) => {
      if (hasShownThisSession()) {
        // Already shown, allow navigation
        return;
      }

      // Prevent the back navigation temporarily
      window.history.pushState({ exitIntentGuard: true }, "", currentPath);
      
      // Show the modal
      setIsVisible(true);
      markAsShown();
      
      // Set up the pending navigation
      setPendingNavigation(() => () => {
        window.history.go(-2); // Go back past our guard state
      });
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [enabled, hasShownThisSession, markAsShown]);

  if (!isVisible) return null;

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={handleStay}
    >
      <div 
        className="bg-background rounded-xl shadow-2xl max-w-sm w-full p-6 space-y-4 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center">
            <AlertTriangle size={28} className="text-amber-600" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold text-foreground text-center">
          Últimas unidades disponíveis
        </h2>

        {/* Text */}
        <p className="text-sm text-muted-foreground text-center leading-relaxed">
          Este modelo está com estoque limitado e alta demanda. Se sair agora, pode não encontrar mais esta oferta disponível.
        </p>

        {/* Buttons */}
        <div className="space-y-2 pt-2">
          <button
            onClick={handleStay}
            className="w-full py-3 px-4 bg-accent text-accent-foreground font-medium rounded-full hover:opacity-90 transition-opacity"
          >
            Continuar comprando
          </button>
          <button
            onClick={handleLeave}
            className="w-full py-2.5 px-4 text-muted-foreground text-sm hover:text-foreground transition-colors"
          >
            Sair mesmo assim
          </button>
        </div>
      </div>
    </div>
  );
}
