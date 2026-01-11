import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function PoliticaPrivacidadePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
          Política de Privacidade
        </h1>
        
        <div className="prose prose-sm md:prose-base max-w-none text-muted-foreground space-y-6">
          <p className="text-foreground font-medium">
            Última atualização: Janeiro de 2025
          </p>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              1. Informações Gerais
            </h2>
            <p>
              A Loja Tools está comprometida com a proteção da privacidade e dos dados pessoais de seus usuários. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações pessoais quando você utiliza nosso site e serviços.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              2. Dados Coletados
            </h2>
            <p>Podemos coletar os seguintes tipos de informações:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Dados de identificação:</strong> nome completo, CPF, RG, data de nascimento;</li>
              <li><strong>Dados de contato:</strong> endereço de e-mail, número de telefone, endereço completo;</li>
              <li><strong>Dados de navegação:</strong> endereço IP, tipo de navegador, páginas visitadas, tempo de permanência;</li>
              <li><strong>Dados de transação:</strong> histórico de compras, informações de pagamento (processadas de forma segura por terceiros).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              3. Finalidade do Tratamento
            </h2>
            <p>Utilizamos seus dados pessoais para:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Processar e entregar seus pedidos;</li>
              <li>Enviar atualizações sobre o status do pedido;</li>
              <li>Prestar suporte ao cliente;</li>
              <li>Melhorar nossos produtos e serviços;</li>
              <li>Cumprir obrigações legais e regulatórias;</li>
              <li>Prevenir fraudes e garantir a segurança das transações.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              4. Compartilhamento de Dados
            </h2>
            <p>
              Seus dados pessoais poderão ser compartilhados com terceiros apenas nas seguintes situações:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Processadores de pagamento para conclusão de transações;</li>
              <li>Empresas de logística para entrega dos produtos;</li>
              <li>Autoridades governamentais, quando exigido por lei;</li>
              <li>Prestadores de serviços que auxiliam em nossas operações.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              5. Segurança dos Dados
            </h2>
            <p>
              Implementamos medidas técnicas e organizacionais apropriadas para proteger seus dados pessoais contra acesso não autorizado, alteração, divulgação ou destruição. Utilizamos criptografia SSL para proteger as informações transmitidas em nosso site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              6. Seus Direitos
            </h2>
            <p>De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Acessar seus dados pessoais;</li>
              <li>Corrigir dados incompletos, inexatos ou desatualizados;</li>
              <li>Solicitar a exclusão de seus dados;</li>
              <li>Revogar o consentimento a qualquer momento;</li>
              <li>Obter informações sobre o compartilhamento de seus dados.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              7. Cookies
            </h2>
            <p>
              Utilizamos cookies para melhorar sua experiência de navegação, analisar o tráfego do site e personalizar conteúdo. Você pode configurar seu navegador para recusar cookies, mas isso pode afetar algumas funcionalidades do site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              8. Contato
            </h2>
            <p>
              Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato conosco através do e-mail: <strong>contato@lojadomecanico.com.br</strong>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
