import { supabase } from "@/integrations/supabase/client";

interface PixPaymentRequest {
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

interface PixPaymentResponse {
  success: boolean;
  transactionId?: string;
  status?: string;
  qrCode?: string;
  copyPaste?: string;
  expiresAt?: string;
  amount?: number;
  error?: string;
  details?: any;
}

export async function createPixPayment(data: PixPaymentRequest): Promise<PixPaymentResponse> {
  try {
    const { data: response, error } = await supabase.functions.invoke('create-pix-payment', {
      body: data,
    });

    if (error) {
      console.error('Erro ao chamar edge function:', error);
      return {
        success: false,
        error: error.message || 'Erro ao processar pagamento',
      };
    }

    return response as PixPaymentResponse;
  } catch (err: any) {
    console.error('Erro inesperado:', err);
    return {
      success: false,
      error: err.message || 'Erro inesperado ao processar pagamento',
    };
  }
}
