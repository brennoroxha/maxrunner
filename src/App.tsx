import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import { ProductPage } from "./pages/ProductPage";
import PistolaPage from "./pages/PistolaPage";
import LavadoraPage from "./pages/LavadoraPage";
import SoldaPage from "./pages/SoldaPage";
import PlasmaPage from "./pages/PlasmaPage";
import ModuloPage from "./pages/ModuloPage";
import TenisPage from "./pages/TenisPage";
import PreLanding from "./pages/PreLanding";
import CheckoutPage from "./pages/CheckoutPage";
import TenisCheckoutPage from "./pages/TenisCheckoutPage";
import PixPaymentPage from "./pages/PixPaymentPage";
import PixSuccessPage from "./pages/PixSuccessPage";
import PaymentConfirmationPage from "./pages/PaymentConfirmationPage";
import NotFound from "./pages/NotFound";
import PoliticaPrivacidadePage from "./pages/PoliticaPrivacidadePage";
import PoliticaEnvioPage from "./pages/PoliticaEnvioPage";
import PoliticaReembolsoPage from "./pages/PoliticaReembolsoPage";
import TrocasDevolucoes from "./pages/TrocasDevolucoes";
import TermosDeUsoPage from "./pages/TermosDeUsoPage";
import ContatoPage from "./pages/ContatoPage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";

import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/produto/parafusadeira-furadeira-impacto" element={<ProductPage />} />
          <Route path="/produto/pistola-pintura-pulverizadora" element={<PistolaPage />} />
          <Route path="/produto/lavadora-alta-pressao" element={<LavadoraPage />} />
          <Route path="/produto/maquina-solda-inversora" element={<SoldaPage />} />
          <Route path="/produto/maquina-corte-plasma" element={<PlasmaPage />} />
          <Route path="/produto/modulo-amplificador-taramps" element={<ModuloPage />} />
          <Route path="/produto/tenis-corrida-carbon" element={<TenisPage />} />
          <Route path="/entrar" element={<PreLanding />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/checkout/tenis" element={<TenisCheckoutPage />} />
          <Route path="/pagamento/pix" element={<PixPaymentPage />} />
          <Route path="/pagamento/sucesso" element={<PixSuccessPage />} />
          <Route path="/pagamento/confirmado" element={<PaymentConfirmationPage />} />
          <Route path="/politica-privacidade" element={<PoliticaPrivacidadePage />} />
          <Route path="/politica-envio" element={<PoliticaEnvioPage />} />
          <Route path="/politica-reembolso" element={<PoliticaReembolsoPage />} />
          <Route path="/trocas-devolucoes" element={<TrocasDevolucoes />} />
          <Route path="/termos-de-uso" element={<TermosDeUsoPage />} />
          <Route path="/contato" element={<ContatoPage />} />
          <Route path="/admin" element={<AdminLoginPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
