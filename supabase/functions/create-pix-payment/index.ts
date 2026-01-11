import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface PaymentRequest {
  amount: number; // valor em centavos
  customer: {
    name: string;
    email: string;
    phone: string;
    cpf: string;
  };
  shipping: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
  };
  items: Array<{
    title: string;
    unitPrice: number;
    quantity: number;
  }>;
  shippingFee?: number;
}

// Função para enviar evento para UTMIFY
async function sendToUtmify(data: {
  orderId: string;
  status: string;
  amount: number;
  customer: PaymentRequest["customer"];
  items: PaymentRequest["items"];
  createdAt: string;
}) {
  const utmifyToken = Deno.env.get("UTMIFY_API_TOKEN");
  
  if (!utmifyToken) {
    console.log("UTMIFY_API_TOKEN não configurado, pulando envio");
    return;
  }

  try {
    // Mapear status para valores aceitos pela UTMIFY
    const statusMap: Record<string, string> = {
      "waiting_payment": "waiting_payment",
      "paid": "paid",
      "refused": "refused",
      "refunded": "refunded",
      "chargedback": "chargedback",
    };
    
    const mappedStatus = statusMap[data.status] || "waiting_payment";
    const amountInCents = data.amount;
    
    const products = data.items.map((item) => ({
      id: "TENIS-CARBON-30",
      name: item.title,
      planId: "TENIS-CARBON-30",
      planName: item.title,
      quantity: item.quantity,
      priceInCents: item.unitPrice,
    }));

    const utmifyPayload = {
      orderId: data.orderId,
      platform: "custom",
      paymentMethod: "pix",
      status: mappedStatus,
      createdAt: data.createdAt,
      approvedDate: null,
      refundedAt: null,
      customer: {
        name: data.customer.name,
        email: data.customer.email,
        phone: data.customer.phone.replace(/\D/g, ""),
        document: data.customer.cpf.replace(/\D/g, ""),
        country: "BR",
        ip: "0.0.0.0", // IP placeholder quando não disponível
      },
      products,
      trackingParameters: {
        src: null,
        sck: null,
        utm_source: null,
        utm_campaign: null,
        utm_medium: null,
        utm_content: null,
        utm_term: null,
      },
      commission: {
        totalPriceInCents: amountInCents,
        gatewayFeeInCents: 0,
        userCommissionInCents: amountInCents,
        currency: "BRL",
      },
      isTest: false,
    };

    // Log sanitizado
    console.log("Enviando para UTMIFY:", { orderId: utmifyPayload.orderId, status: utmifyPayload.status });

    const response = await fetch("https://api.utmify.com.br/api-credentials/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-token": utmifyToken,
      },
      body: JSON.stringify(utmifyPayload),
    });

    const responseText = await response.text();
    console.log(`UTMIFY Response [${response.status}]:`, responseText);

    if (!response.ok) {
      console.error("Erro ao enviar para UTMIFY:", responseText);
    } else {
      console.log("Evento enviado para UTMIFY com sucesso");
    }
  } catch (error) {
    console.error("Erro ao enviar para UTMIFY:", error);
  }
}

serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const secretKey = Deno.env.get("BESTFY_SECRET_KEY");
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    if (!secretKey) {
      console.error("BESTFY_SECRET_KEY não configurada");
      return new Response(
        JSON.stringify({ error: "Configuração de pagamento inválida" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const payload: PaymentRequest = await req.json();
    
    // Log sanitizado (sem dados sensíveis)
    console.log("Recebendo requisição de pagamento:", {
      amount: payload.amount,
      itemCount: payload.items?.length || 0,
      hasCustomer: !!payload.customer,
      hasShipping: !!payload.shipping,
    });

    // === VALIDAÇÕES COMPLETAS ===
    
    // Validar campos obrigatórios
    if (!payload.amount || !payload.customer || !payload.items || !payload.shipping) {
      return new Response(
        JSON.stringify({ error: "Dados obrigatórios não fornecidos" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validar valor (mínimo R$1, máximo R$100.000)
    if (payload.amount < 100 || payload.amount > 10000000) {
      return new Response(
        JSON.stringify({ error: "Valor inválido" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!payload.customer.email || !emailRegex.test(payload.customer.email)) {
      return new Response(
        JSON.stringify({ error: "Email inválido" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validar CPF (11 dígitos)
    const cleanCpf = payload.customer.cpf?.replace(/\D/g, "") || "";
    if (cleanCpf.length !== 11) {
      return new Response(
        JSON.stringify({ error: "CPF inválido" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validar telefone - Bestfy espera formato brasileiro: DDD + número (10-11 dígitos)
    let cleanPhone = payload.customer.phone?.replace(/\D/g, "") || "";
    
    // Se o telefone começa com 55 e tem 12-13 dígitos, remover o código do país
    if (cleanPhone.startsWith("55") && (cleanPhone.length === 12 || cleanPhone.length === 13)) {
      cleanPhone = cleanPhone.substring(2); // Remover os primeiros 2 dígitos (55)
    }
    
    // Validar que agora temos 10-11 dígitos (DDD + número)
    if (cleanPhone.length < 10 || cleanPhone.length > 11) {
      return new Response(
        JSON.stringify({ error: "Telefone inválido. Use DDD + número (ex: 11999999999)" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validar items
    if (!Array.isArray(payload.items) || payload.items.length === 0) {
      return new Response(
        JSON.stringify({ error: "Itens inválidos" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validar shipping
    if (!payload.shipping.street || !payload.shipping.number || 
        !payload.shipping.neighborhood || !payload.shipping.city || 
        !payload.shipping.state || !payload.shipping.zipCode) {
      return new Response(
        JSON.stringify({ error: "Endereço incompleto" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Montar autenticação Basic
    const authString = btoa(`${secretKey}:x`);

    // URL do webhook para receber notificações
    const webhookUrl = `${supabaseUrl}/functions/v1/bestfy-webhook`;

    // Montar corpo da requisição para a Bestfy
    const bestfyPayload = {
      amount: payload.amount,
      paymentMethod: "pix",
      postbackUrl: webhookUrl,
      customer: {
        name: payload.customer.name,
        email: payload.customer.email,
        // Usar cleanPhone que já inclui código do país
        phone: cleanPhone,
        document: {
          type: "cpf",
          number: payload.customer.cpf.replace(/\D/g, ""),
        },
        address: {
          street: payload.shipping.street,
          streetNumber: payload.shipping.number,
          complement: payload.shipping.complement || "",
          neighborhood: payload.shipping.neighborhood,
          city: payload.shipping.city,
          state: payload.shipping.state,
          zipCode: payload.shipping.zipCode.replace(/\D/g, ""),
          country: "br",
        },
      },
      shipping: {
        fee: payload.shippingFee || 0,
        address: {
          street: payload.shipping.street,
          streetNumber: payload.shipping.number,
          complement: payload.shipping.complement || "",
          neighborhood: payload.shipping.neighborhood,
          city: payload.shipping.city,
          state: payload.shipping.state,
          zipCode: payload.shipping.zipCode.replace(/\D/g, ""),
          country: "br",
        },
      },
      items: payload.items.map((item) => ({
        title: item.title,
        unitPrice: item.unitPrice,
        quantity: item.quantity,
        tangible: true,
      })),
      pix: {
        expirationInMinutes: 30,
      },
    };

    // Log sanitizado - sem dados sensíveis (incluindo formato do telefone para debug)
    console.log("Enviando para Bestfy:", { 
      amount: bestfyPayload.amount, 
      itemCount: bestfyPayload.items.length,
      phoneLength: cleanPhone.length,
      phonePrefix: cleanPhone.substring(0, 4) + "****"
    });

    // Fazer requisição para a API Bestfy
    const response = await fetch("https://api.bestfybr.com.br/v1/transactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": `Basic ${authString}`,
      },
      body: JSON.stringify(bestfyPayload),
    });

    const responseData = await response.json();
    // Log sanitizado - apenas status e ID
    console.log("Resposta Bestfy:", { id: responseData.id, status: responseData.status });

    if (!response.ok) {
      console.error("Erro da Bestfy:", responseData);
      return new Response(
        JSON.stringify({
          error: responseData.message || "Erro ao processar pagamento",
          details: responseData,
        }),
        { status: response.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const copyPaste =
      responseData?.pix?.qrcode ??
      responseData?.pix?.copyPaste ??
      responseData?.pix?.qrCodeText ??
      responseData?.pix?.qr_code ??
      null;

    const qrCode =
      responseData?.pix?.qrCodeImage ??
      responseData?.pix?.qrCodeBase64 ??
      responseData?.pix?.qrCode ??
      responseData?.qrCode ??
      null;

    const expiresAt =
      responseData?.pix?.expiresAt ??
      responseData?.pix?.expirationDate ??
      responseData?.pix?.expirationDateTime ??
      null;

    // Salvar transação no banco de dados
    const { error: insertError } = await supabase.from("pix_transactions").insert({
      bestfy_id: responseData.id.toString(),
      status: responseData.status,
      amount: responseData.amount,
      customer_name: payload.customer.name,
      customer_email: payload.customer.email,
      customer_phone: payload.customer.phone,
      customer_cpf: payload.customer.cpf,
      shipping_street: payload.shipping.street,
      shipping_number: payload.shipping.number,
      shipping_complement: payload.shipping.complement || null,
      shipping_neighborhood: payload.shipping.neighborhood,
      shipping_city: payload.shipping.city,
      shipping_state: payload.shipping.state,
      shipping_zip_code: payload.shipping.zipCode,
      items: payload.items,
      pix_copy_paste: copyPaste,
    });

    if (insertError) {
      console.error("Erro ao salvar transação:", insertError);
      // Continuar mesmo com erro de inserção
    }

    // Enviar evento para UTMIFY (não bloqueia a resposta)
    sendToUtmify({
      orderId: responseData.id.toString(),
      status: responseData.status,
      amount: responseData.amount,
      customer: payload.customer,
      items: payload.items,
      createdAt: new Date().toISOString(),
    }).catch(console.error);

    // Retornar dados do PIX para o frontend
    return new Response(
      JSON.stringify({
        success: true,
        transactionId: responseData.id,
        status: responseData.status,
        qrCode,
        copyPaste,
        expiresAt,
        amount: responseData.amount,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Erro na função create-pix-payment:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Erro interno do servidor" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
