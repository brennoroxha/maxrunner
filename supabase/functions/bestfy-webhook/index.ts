import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Função para criar hash SHA-256
async function hashSHA256(data: string): Promise<string> {
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data.toLowerCase().trim());
  const hashBuffer = await crypto.subtle.digest("SHA-256", dataBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Função para enviar evento para TikTok Events API (Server-Side)
async function sendToTikTok(transaction: any, eventType: string) {
  const accessToken = Deno.env.get("TIKTOK_ACCESS_TOKEN");
  const pixelId = Deno.env.get("TIKTOK_PIXEL_ID");

  if (!accessToken || !pixelId) {
    console.log("TikTok Events API não configurado, pulando envio");
    return;
  }

  try {
    const amountInReais = (transaction.amount || 0) / 100;
    const timestamp = Math.floor(Date.now() / 1000);

    // Preparar dados do usuário com hash
    const userData: any = {};
    
    if (transaction.customer_email) {
      userData.email = await hashSHA256(transaction.customer_email);
    }
    if (transaction.customer_phone) {
      const cleanPhone = transaction.customer_phone.replace(/\D/g, "");
      userData.phone = await hashSHA256(cleanPhone);
    }
    if (transaction.customer_cpf) {
      const cleanCpf = transaction.customer_cpf.replace(/\D/g, "");
      userData.external_id = await hashSHA256(cleanCpf);
    }

    // Preparar items do pedido
    const items = Array.isArray(transaction.items) ? transaction.items : [];
    const contents = items.map((item: any) => ({
      content_id: item.sku || "TENIS-CARBON-30",
      content_type: "product",
      content_name: item.title || "Tênis Carbon 3.0",
      content_category: "Tênis de Corrida",
      price: (item.unitPrice || amountInReais * 100) / 100,
      quantity: item.quantity || 1,
      brand: "RAVR Road",
    }));

    // Se não há items, criar um default
    const finalContents = contents.length > 0 ? contents : [{
      content_id: "TENIS-CARBON-30",
      content_type: "product",
      content_name: "Tênis Carbon 3.0",
      content_category: "Tênis de Corrida",
      price: amountInReais,
      quantity: 1,
      brand: "RAVR Road",
    }];

    // Payload para TikTok Events API
    const eventPayload = {
      pixel_code: pixelId,
      event: eventType,
      event_id: `${transaction.bestfy_id}_${eventType}_${timestamp}`,
      timestamp: new Date(transaction.paid_at || transaction.updated_at || Date.now()).toISOString(),
      context: {
        user: userData,
        page: {
          url: "https://maxrunner.com.br/pagamento/confirmado",
        },
      },
      properties: {
        contents: finalContents,
        content_type: "product",
        currency: "BRL",
        value: amountInReais,
        order_id: transaction.bestfy_id,
        description: `Compra confirmada - Pedido #${transaction.bestfy_id}`,
      },
    };

    // Log sanitizado
    console.log("Enviando para TikTok Events API:", {
      event: eventPayload.event,
      event_id: eventPayload.event_id,
      value: eventPayload.properties.value,
      order_id: eventPayload.properties.order_id,
    });

    const response = await fetch("https://business-api.tiktok.com/open_api/v1.3/event/track/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Access-Token": accessToken,
      },
      body: JSON.stringify({
        event_source: "web",
        event_source_id: pixelId,
        data: [eventPayload],
      }),
    });

    const responseData = await response.json();
    console.log(`TikTok Events API Response [${response.status}]:`, JSON.stringify(responseData));

    if (!response.ok || responseData.code !== 0) {
      console.error("Erro ao enviar para TikTok:", responseData.message || responseData);
    } else {
      console.log("Evento enviado para TikTok com sucesso:", eventType);
    }
  } catch (error) {
    console.error("Erro ao enviar para TikTok Events API:", error);
  }
}

// Função para enviar evento para UTMIFY
async function sendToUtmify(transaction: any, status: string) {
  const utmifyToken = Deno.env.get("UTMIFY_API_TOKEN");
  
  if (!utmifyToken) {
    console.log("UTMIFY_API_TOKEN não configurado, pulando envio");
    return;
  }

  try {
    // Mapear status Bestfy para status UTMIFY
    const utmifyStatusMap: Record<string, string> = {
      "waiting_payment": "waiting_payment",
      "paid": "paid",
      "approved": "paid",
      "refunded": "refunded",
      "cancelled": "refused",
      "expired": "refused",
      "refused": "refused",
      "chargedback": "chargedback",
    };

    const utmifyStatus = utmifyStatusMap[status] || "waiting_payment";
    const amountInCents = transaction.amount || 0;

    // Preparar items do pedido
    const items = Array.isArray(transaction.items) ? transaction.items : [];
    const products = items.map((item: any) => ({
      id: item.sku || item.id || "TENIS-CARBON-30",
      name: item.title || item.name || "Tênis Carbon 3.0",
      planId: item.sku || item.id || "TENIS-CARBON-30",
      planName: item.title || item.name || "Tênis Carbon 3.0",
      quantity: item.quantity || 1,
      priceInCents: item.unitPrice || item.price || amountInCents,
    }));

    // Se não há items, criar um default
    const finalProducts = products.length > 0 ? products : [{
      id: "TENIS-CARBON-30",
      name: "Tênis Carbon 3.0",
      planId: "TENIS-CARBON-30",
      planName: "Tênis Carbon 3.0",
      quantity: 1,
      priceInCents: amountInCents,
    }];

    // Payload para UTMIFY - formato correto
    const utmifyPayload = {
      orderId: transaction.bestfy_id,
      platform: "custom",
      paymentMethod: "pix",
      status: utmifyStatus,
      createdAt: transaction.created_at,
      approvedDate: status === "paid" ? (transaction.paid_at || new Date().toISOString()) : null,
      refundedAt: status === "refunded" ? new Date().toISOString() : null,
      customer: {
        name: transaction.customer_name || "Cliente",
        email: transaction.customer_email || "cliente@email.com",
        phone: (transaction.customer_phone || "").replace(/\D/g, "") || "00000000000",
        document: (transaction.customer_cpf || "").replace(/\D/g, "") || "00000000000",
        country: "BR",
        ip: "0.0.0.0",
      },
      products: finalProducts,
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
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Parse webhook payload
    const payload = await req.json();
    
    // Extrair ID da transação
    const transactionId = payload.id?.toString();
    const status = payload.status;
    const paidAmount = payload.paidAmount || 0;
    const paidAt = payload.paidAt || null;

    // === VALIDAÇÃO DE SEGURANÇA ===
    
    // 1. Validar que temos um ID
    if (!transactionId) {
      console.warn("Webhook rejeitado: sem ID de transação");
      return new Response(
        JSON.stringify({ success: true, message: "Webhook ignorado - sem ID" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 2. Validar que temos um status válido
    const validStatuses = ["waiting_payment", "paid", "approved", "refunded", "cancelled", "expired", "refused", "chargedback"];
    if (!status || !validStatuses.includes(status)) {
      console.warn(`Webhook rejeitado: status inválido '${status}' para transação ${transactionId}`);
      return new Response(
        JSON.stringify({ success: true, message: "Webhook ignorado - status inválido" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 3. VERIFICAR SE A TRANSAÇÃO EXISTE NO NOSSO BANCO ANTES DE PROCESSAR
    const { data: existingTransaction, error: checkError } = await supabase
      .from("pix_transactions")
      .select("id, bestfy_id, status")
      .eq("bestfy_id", transactionId)
      .maybeSingle();

    if (checkError) {
      console.error("Erro ao verificar transação:", checkError);
      return new Response(
        JSON.stringify({ error: "Erro ao verificar transação" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 4. Se a transação NÃO existe no nosso banco, ignorar silenciosamente
    if (!existingTransaction) {
      console.warn(`Webhook ignorado: transação ${transactionId} não pertence a este sistema`);
      return new Response(
        JSON.stringify({ success: true, message: "Webhook processado" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // === TRANSAÇÃO VÁLIDA - PROCESSAR ===
    const previousStatus = existingTransaction.status;
    console.log(`Processando webhook: transação ${transactionId}, status: ${previousStatus} -> ${status}`);

    // Atualizar status da transação no banco
    const { error: updateError } = await supabase
      .from("pix_transactions")
      .update({
        status,
        paid_amount: paidAmount,
        paid_at: paidAt,
      })
      .eq("bestfy_id", transactionId);

    if (updateError) {
      console.error("Erro ao atualizar transação:", updateError);
      return new Response(
        JSON.stringify({ error: "Erro ao atualizar transação" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log(`Transação ${transactionId} atualizada: ${previousStatus} -> ${status}`);

    // Buscar transação completa para enviar para integrações
    const { data: transaction, error: fetchError } = await supabase
      .from("pix_transactions")
      .select("*")
      .eq("bestfy_id", transactionId)
      .single();

    if (fetchError) {
      console.error("Erro ao buscar transação para integrações:", fetchError);
    } else if (transaction) {
      // === ENVIAR PARA INTEGRAÇÕES ===
      
      // Enviar para UTMIFY (não bloqueia resposta do webhook)
      sendToUtmify(transaction, status).catch(console.error);

      // Enviar para TikTok Events API APENAS quando status mudar para "paid"
      // E apenas se o status anterior NÃO era "paid" (evita duplicatas)
      if ((status === "paid" || status === "approved") && previousStatus !== "paid" && previousStatus !== "approved") {
        console.log(`Enviando evento Purchase para TikTok - Transação ${transactionId}`);
        sendToTikTok(transaction, "CompletePayment").catch(console.error);
      }
    }

    return new Response(
      JSON.stringify({ success: true, message: "Webhook processado com sucesso" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("Erro no webhook Bestfy:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Erro interno" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
