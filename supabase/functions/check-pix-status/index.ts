import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    // Usar service_role para bypass RLS (tabela protegida)
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { transactionId } = await req.json();

    if (!transactionId) {
      return new Response(
        JSON.stringify({ error: "transactionId é obrigatório" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Primeiro, tentar buscar do banco de dados (mais rápido se webhook já atualizou)
    const { data: transaction, error: dbError } = await supabase
      .from("pix_transactions")
      .select("*")
      .eq("bestfy_id", transactionId.toString())
      .maybeSingle();

    if (transaction) {
      // Transação encontrada no banco
      let simplifiedStatus = "pending";
      if (transaction.status === "paid") {
        simplifiedStatus = "paid";
      } else if (transaction.status === "refused" || transaction.status === "chargedback") {
        simplifiedStatus = "failed";
      } else if (transaction.status === "refunded") {
        simplifiedStatus = "refunded";
      }

      return new Response(
        JSON.stringify({
          success: true,
          transactionId: transaction.bestfy_id,
          status: simplifiedStatus,
          rawStatus: transaction.status,
          paidAt: transaction.paid_at,
          amount: transaction.amount,
        }),
        {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Se não encontrou no banco, consultar API Bestfy como fallback
    const secretKey = Deno.env.get("BESTFY_SECRET_KEY");

    if (!secretKey) {
      return new Response(
        JSON.stringify({ error: "Configuração inválida" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const authString = btoa(`${secretKey}:x`);

    const response = await fetch(`https://api.bestfybr.com.br/v1/transactions/${transactionId}`, {
      method: "GET",
      headers: {
        "Accept": "application/json",
        "Authorization": `Basic ${authString}`,
      },
    });

    const responseData = await response.json();
    // Log sanitizado
    console.log("Status da transação (API):", { id: responseData.id, status: responseData.status });

    if (!response.ok) {
      console.error("Erro ao consultar Bestfy:", responseData);
      return new Response(
        JSON.stringify({ error: "Erro ao consultar status" }),
        { status: response.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Mapear status
    let simplifiedStatus = "pending";
    if (responseData.status === "paid") {
      simplifiedStatus = "paid";
    } else if (responseData.status === "refused" || responseData.status === "chargedback") {
      simplifiedStatus = "failed";
    } else if (responseData.status === "refunded") {
      simplifiedStatus = "refunded";
    }

    return new Response(
      JSON.stringify({
        success: true,
        transactionId: responseData.id,
        status: simplifiedStatus,
        rawStatus: responseData.status,
        paidAt: responseData.paidAt,
        amount: responseData.amount,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Erro na função check-pix-status:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Erro interno do servidor" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
