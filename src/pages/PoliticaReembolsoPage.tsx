import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function PoliticaReembolsoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
          Política de Reembolso
        </h1>
        
        <div className="prose prose-sm md:prose-base max-w-none text-muted-foreground space-y-6">
          <p className="text-foreground font-medium">
            Última atualização: Janeiro de 2025
          </p>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              1. Direito de Arrependimento
            </h2>
            <p>
              De acordo com o Código de Defesa do Consumidor (Art. 49), você tem o direito de desistir da compra em até 7 (sete) dias corridos após o recebimento do produto, sem necessidade de justificativa.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              2. Condições para Reembolso
            </h2>
            <p>Para solicitar o reembolso, o produto deve:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Estar em sua embalagem original, sem sinais de uso;</li>
              <li>Conter todos os acessórios, manuais e componentes;</li>
              <li>Não apresentar danos causados pelo cliente;</li>
              <li>Estar acompanhado da nota fiscal.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              3. Como Solicitar o Reembolso
            </h2>
            <p>Para iniciar o processo de reembolso:</p>
            <ol className="list-decimal pl-6 space-y-2 mt-3">
              <li>Entre em contato conosco através do e-mail contato@lojadomecanico.com.br;</li>
              <li>Informe o número do pedido e o motivo da solicitação;</li>
              <li>Aguarde as instruções para devolução do produto;</li>
              <li>Envie o produto conforme orientações recebidas.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              4. Prazo para Reembolso
            </h2>
            <p>
              Após o recebimento e análise do produto devolvido, o reembolso será processado em até:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Cartão de crédito:</strong> Até 2 faturas subsequentes, conforme política da operadora;</li>
              <li><strong>Pix:</strong> Até 7 dias úteis;</li>
              <li><strong>Boleto bancário:</strong> Até 10 dias úteis, mediante informação dos dados bancários.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              5. Custos de Devolução
            </h2>
            <p>
              Em caso de arrependimento (Art. 49 CDC), os custos de devolução serão de nossa responsabilidade. Para outras situações, os custos poderão ser do cliente, conforme análise do caso.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              6. Produtos com Defeito
            </h2>
            <p>
              Produtos com defeito de fabricação serão substituídos ou reembolsados integralmente, incluindo custos de frete. Consulte também nossa Política de Trocas e Devoluções para mais informações.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              7. Reembolso Parcial
            </h2>
            <p>
              Em casos onde o produto foi devolvido com sinais de uso, embalagem danificada ou itens faltantes, poderá ser aplicado um reembolso parcial, proporcional ao estado do produto.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              8. Contato
            </h2>
            <p>
              Para solicitar reembolso ou esclarecer dúvidas: <strong>contato@lojadomecanico.com.br</strong>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
