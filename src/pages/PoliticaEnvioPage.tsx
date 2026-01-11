import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function PoliticaEnvioPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
          Política de Envio
        </h1>
        
        <div className="prose prose-sm md:prose-base max-w-none text-muted-foreground space-y-6">
          <p className="text-foreground font-medium">
            Última atualização: Janeiro de 2025
          </p>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              1. Prazo de Envio
            </h2>
            <p>
              Após a confirmação do pagamento, seu pedido será processado e enviado dentro do prazo informado na página do produto. O prazo de entrega varia de acordo com a região de destino e a modalidade de envio escolhida.
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Processamento:</strong> 1 a 2 dias úteis após confirmação do pagamento;</li>
              <li><strong>Envio:</strong> Conforme prazo estimado na finalização da compra;</li>
              <li><strong>Dias úteis:</strong> Não inclui sábados, domingos e feriados.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              2. Formas de Envio
            </h2>
            <p>Trabalhamos com as seguintes modalidades de envio:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Correios (PAC e SEDEX):</strong> Disponível para todo o Brasil;</li>
              <li><strong>Transportadoras parceiras:</strong> Para produtos de maior volume;</li>
              <li><strong>Frete grátis:</strong> Disponível em promoções específicas ou acima de determinado valor de compra.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              3. Rastreamento
            </h2>
            <p>
              Após o envio do pedido, você receberá um e-mail com o código de rastreamento para acompanhar a entrega em tempo real. O rastreamento também ficará disponível na área do cliente em nosso site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              4. Endereço de Entrega
            </h2>
            <p>
              É responsabilidade do cliente fornecer o endereço de entrega correto e completo. Em caso de erro no endereço informado, custos adicionais de reenvio poderão ser cobrados.
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Verifique todos os dados antes de confirmar o pedido;</li>
              <li>Inclua referências e complementos quando necessário;</li>
              <li>Mantenha um telefone de contato atualizado.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              5. Tentativas de Entrega
            </h2>
            <p>
              Os Correios e transportadoras realizam até 3 tentativas de entrega. Caso não seja possível entregar o produto, ele será encaminhado para retirada na agência mais próxima ou retornará ao nosso centro de distribuição.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              6. Atrasos na Entrega
            </h2>
            <p>
              Eventualmente, podem ocorrer atrasos por motivos alheios à nossa vontade, como:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Condições climáticas adversas;</li>
              <li>Problemas logísticos das transportadoras;</li>
              <li>Greves ou paralisações;</li>
              <li>Dificuldades de acesso ao endereço de entrega.</li>
            </ul>
            <p className="mt-3">
              Em caso de atraso significativo, entre em contato conosco para verificar o status do seu pedido.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              7. Recebimento do Produto
            </h2>
            <p>
              Ao receber o produto, verifique a embalagem antes de assinar o comprovante de entrega. Em caso de avarias visíveis, recuse o recebimento e entre em contato conosco imediatamente.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mt-6 mb-3">
              8. Contato
            </h2>
            <p>
              Para dúvidas sobre envio e entrega, entre em contato: <strong>contato@lojadomecanico.com.br</strong>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
