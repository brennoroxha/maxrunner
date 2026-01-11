import { supabase } from "@/integrations/supabase/client";

interface PixStatusResponse {
  success: boolean;
  transactionId?: number;
  status?: "pending" | "paid" | "failed" | "refunded";
  rawStatus?: string;
  paidAt?: string;
  amount?: number;
  error?: string;
}

export async function checkPixStatus(transactionId: string): Promise<PixStatusResponse> {
  try {
    const { data: response, error } = await supabase.functions.invoke("check-pix-status", {
      body: { transactionId },
    });

    if (error) {
      console.error("Erro ao verificar status:", error);
      return {
        success: false,
        error: error.message || "Erro ao verificar status",
      };
    }

    return response as PixStatusResponse;
  } catch (err: any) {
    console.error("Erro inesperado:", err);
    return {
      success: false,
      error: err.message || "Erro inesperado",
    };
  }
}
