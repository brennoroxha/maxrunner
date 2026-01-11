import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function TermosDeUsoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
          Termos de Uso
        </h1>
        
        <div className="prose prose-sm md:prose-base max-w-none text-muted-foreground space-y-6">
          <p className="text-foreground font-medium">
            Última atualização: Janeiro de 2025
          </p>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              1. Aceitação dos Termos
            </h2>
            <p>
              Ao acessar e utilizar o site da Loja Tools, você concorda com estes Termos de Uso. Se não concordar com qualquer parte destes termos, por favor, não utilize nosso site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              2. Uso do Site
            </h2>
            <p>Ao utilizar nosso site, você concorda em:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Fornecer informações verdadeiras, precisas e atualizadas;</li>
              <li>Não utilizar o site para fins ilegais ou não autorizados;</li>
              <li>Não tentar acessar áreas restritas do sistema;</li>
              <li>Não transmitir vírus ou códigos maliciosos;</li>
              <li>Respeitar os direitos de propriedade intelectual.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              3. Cadastro e Conta
            </h2>
            <p>
              Para realizar compras, pode ser necessário criar uma conta. Você é responsável por manter a confidencialidade de suas credenciais de acesso e por todas as atividades realizadas em sua conta.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              4. Produtos e Preços
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Os preços podem ser alterados sem aviso prévio;</li>
              <li>As imagens dos produtos são ilustrativas;</li>
              <li>Nos reservamos o direito de limitar quantidades;</li>
              <li>Promoções têm prazo de validade definido;</li>
              <li>Erros de digitação em preços podem ser corrigidos.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              5. Processo de Compra
            </h2>
            <p>
              A confirmação do pedido não garante automaticamente a disponibilidade do produto. Em caso de indisponibilidade, entraremos em contato para oferecer alternativas ou realizar o cancelamento com reembolso integral.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              6. Propriedade Intelectual
            </h2>
            <p>
              Todo o conteúdo do site (textos, imagens, logos, layout) é protegido por direitos autorais e não pode ser reproduzido, distribuído ou utilizado sem autorização prévia por escrito.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              7. Limitação de Responsabilidade
            </h2>
            <p>
              Não nos responsabilizamos por danos indiretos, incidentais ou consequenciais decorrentes do uso ou impossibilidade de uso do site, exceto nos casos previstos em lei.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              8. Links Externos
            </h2>
            <p>
              Nosso site pode conter links para sites de terceiros. Não somos responsáveis pelo conteúdo ou práticas de privacidade desses sites.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              9. Modificações dos Termos
            </h2>
            <p>
              Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. As alterações entram em vigor imediatamente após a publicação no site. O uso continuado do site após modificações constitui aceitação dos novos termos.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              10. Lei Aplicável
            </h2>
            <p>
              Estes termos são regidos pelas leis da República Federativa do Brasil. Qualquer disputa será resolvida no foro da comarca de nosso domicílio.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              11. Contato
            </h2>
            <p>
              Dúvidas sobre os Termos de Uso: <strong>contato@lojadomecanico.com.br</strong>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
