import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function TrocasDevolucoes() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
          Trocas e Devoluções
        </h1>
        
        <div className="prose prose-sm md:prose-base max-w-none text-muted-foreground space-y-6">
          <p className="text-foreground font-medium">
            Última atualização: Janeiro de 2025
          </p>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              1. Prazo para Troca ou Devolução
            </h2>
            <p>
              Você pode solicitar a troca ou devolução do produto nos seguintes prazos:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Arrependimento:</strong> Até 7 dias corridos após o recebimento;</li>
              <li><strong>Defeito aparente:</strong> Até 30 dias após o recebimento;</li>
              <li><strong>Defeito oculto:</strong> Até 90 dias após a constatação do problema.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              2. Condições para Troca
            </h2>
            <p>Para que a troca seja aceita, o produto deve:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Estar na embalagem original, sem violação;</li>
              <li>Não apresentar sinais de uso;</li>
              <li>Conter todos os acessórios, manuais e componentes;</li>
              <li>Estar acompanhado da nota fiscal de compra.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              3. Como Solicitar Troca ou Devolução
            </h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Entre em contato pelo e-mail contato@lojadomecanico.com.br;</li>
              <li>Informe o número do pedido e descreva o motivo da solicitação;</li>
              <li>Se possível, envie fotos do produto (especialmente em caso de defeito);</li>
              <li>Aguarde a análise e as instruções de envio;</li>
              <li>Envie o produto conforme as orientações recebidas.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              4. Análise do Produto
            </h2>
            <p>
              Após recebermos o produto, nossa equipe realizará uma análise em até 5 dias úteis. Você será informado sobre o resultado por e-mail.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              5. Opções Disponíveis
            </h2>
            <p>Após aprovação da solicitação, você pode escolher entre:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Troca por outro produto:</strong> Mesmo modelo ou valor equivalente;</li>
              <li><strong>Crédito na loja:</strong> Para utilizar em compras futuras;</li>
              <li><strong>Reembolso:</strong> Conforme nossa Política de Reembolso.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              6. Custos de Envio
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Defeito de fabricação:</strong> Frete por nossa conta;</li>
              <li><strong>Arrependimento:</strong> Frete por nossa conta;</li>
              <li><strong>Troca por preferência:</strong> Frete por conta do cliente.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              7. Produtos Não Elegíveis
            </h2>
            <p>Não aceitamos troca ou devolução de:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Produtos com sinais claros de mau uso;</li>
              <li>Produtos sem embalagem original;</li>
              <li>Produtos com peças ou acessórios faltantes;</li>
              <li>Produtos danificados pelo cliente.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              8. Contato
            </h2>
            <p>
              Dúvidas sobre trocas e devoluções: <strong>contato@lojadomecanico.com.br</strong>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
