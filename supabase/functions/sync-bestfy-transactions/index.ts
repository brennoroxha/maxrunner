import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Função para enviar evento para UTMIFY
async function sendToUtmify(transaction: any, status: string) {
  const utmifyToken = Deno.env.get("UTMIFY_API_TOKEN");
  
  if (!utmifyToken) {
    console.log("UTMIFY_API_TOKEN não configurado, pulando envio");
    return;
  }

  try {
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

    const items = Array.isArray(transaction.items) ? transaction.items : [];
    const products = items.map((item: any) => ({
      id: item.sku || item.id || "TENIS-CARBON-30",
      name: item.title || item.name || "Tênis Carbon 3.0",
      planId: item.sku || item.id || "TENIS-CARBON-30",
      planName: item.title || item.name || "Tênis Carbon 3.0",
      quantity: item.quantity || 1,
      priceInCents: item.unitPrice || item.price || amountInCents,
    }));

    const finalProducts = products.length > 0 ? products : [{
      id: "TENIS-CARBON-30",
      name: "Tênis Carbon 3.0",
      planId: "TENIS-CARBON-30",
      planName: "Tênis Carbon 3.0",
      quantity: 1,
      priceInCents: amountInCents,
    }];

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

// Função para buscar status de uma transação na Bestfy
async function fetchBestfyTransaction(transactionId: string, secretKey: string): Promise<any> {
  const authString = btoa(`${secretKey}:x`);
  
  try {
    const response = await fetch(`https://api.bestfybr.com.br/v1/transactions/${transactionId}`, {
      method: "GET",
      headers: {
        "Accept": "application/json",
        "Authorization": `Basic ${authString}`,
      },
    });

    if (!response.ok) {
      console.error(`Erro ao buscar transação ${transactionId}: ${response.status}`);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error(`Erro ao buscar transação ${transactionId}:`, error);
    return null;
  }
}

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verificar autorização (apenas admin pode sincronizar)
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(
        JSON.stringify({ error: "Não autorizado" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const secretKey = Deno.env.get("BESTFY_SECRET_KEY");
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    if (!secretKey) {
      return new Response(
        JSON.stringify({ error: "BESTFY_SECRET_KEY não configurada" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Verificar se é admin
    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: userError } = await supabase.auth.getUser(token);

    if (userError || !userData.user) {
      return new Response(
        JSON.stringify({ error: "Token inválido" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { data: roleData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userData.user.id)
      .eq("role", "admin")
      .maybeSingle();

    if (!roleData) {
      return new Response(
        JSON.stringify({ error: "Acesso negado" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Parse do body para ver se foi passado um ID específico ou sincronizar todos pendentes
    let specificIds: string[] = [];
    try {
      const body = await req.json();
      if (body.transactionIds && Array.isArray(body.transactionIds)) {
        specificIds = body.transactionIds;
      }
    } catch {
      // Sem body, sincroniza todos pendentes
    }

    // Buscar transações pendentes no banco
    let query = supabase
      .from("pix_transactions")
      .select("*")
      .in("status", ["waiting_payment", "pending"]);

    if (specificIds.length > 0) {
      query = supabase
        .from("pix_transactions")
        .select("*")
        .in("bestfy_id", specificIds);
    }

    const { data: pendingTransactions, error: fetchError } = await query;

    if (fetchError) {
      console.error("Erro ao buscar transações pendentes:", fetchError);
      return new Response(
        JSON.stringify({ error: "Erro ao buscar transações" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!pendingTransactions || pendingTransactions.length === 0) {
      return new Response(
        JSON.stringify({ success: true, message: "Nenhuma transação pendente para sincronizar", updated: 0 }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log(`Sincronizando ${pendingTransactions.length} transações...`);

    let updatedCount = 0;
    const results: any[] = [];

    for (const transaction of pendingTransactions) {
      const bestfyData = await fetchBestfyTransaction(transaction.bestfy_id, secretKey);

      if (!bestfyData) {
        results.push({ id: transaction.bestfy_id, status: "error", message: "Não encontrado na Bestfy" });
        continue;
      }

      const newStatus = bestfyData.status;
      const paidAmount = bestfyData.paidAmount || 0;
      const paidAt = bestfyData.paidAt || null;

      // Se o status mudou, atualizar no banco
      if (newStatus !== transaction.status) {
        console.log(`Atualizando ${transaction.bestfy_id}: ${transaction.status} -> ${newStatus}`);

        const { error: updateError } = await supabase
          .from("pix_transactions")
          .update({
            status: newStatus,
            paid_amount: paidAmount,
            paid_at: paidAt,
          })
          .eq("bestfy_id", transaction.bestfy_id);

        if (updateError) {
          console.error(`Erro ao atualizar ${transaction.bestfy_id}:`, updateError);
          results.push({ id: transaction.bestfy_id, status: "error", message: updateError.message });
        } else {
          updatedCount++;
          results.push({ id: transaction.bestfy_id, status: "updated", oldStatus: transaction.status, newStatus });

          // Buscar transação atualizada e enviar para UTMIFY
          const { data: updatedTransaction } = await supabase
            .from("pix_transactions")
            .select("*")
            .eq("bestfy_id", transaction.bestfy_id)
            .maybeSingle();

          if (updatedTransaction) {
            await sendToUtmify(updatedTransaction, newStatus);
          }
        }
      } else {
        results.push({ id: transaction.bestfy_id, status: "unchanged", currentStatus: newStatus });
      }
    }

    console.log(`Sincronização concluída: ${updatedCount} transações atualizadas`);

    return new Response(
      JSON.stringify({
        success: true,
        message: `Sincronização concluída`,
        total: pendingTransactions.length,
        updated: updatedCount,
        results,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("Erro na sincronização:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Erro interno" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
