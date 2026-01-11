-- Tabela para armazenar transações PIX
CREATE TABLE public.pix_transactions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  bestfy_id TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'waiting_payment',
  amount INTEGER NOT NULL,
  paid_amount INTEGER DEFAULT 0,
  customer_name TEXT,
  customer_email TEXT,
  customer_phone TEXT,
  customer_cpf TEXT,
  shipping_street TEXT,
  shipping_number TEXT,
  shipping_complement TEXT,
  shipping_neighborhood TEXT,
  shipping_city TEXT,
  shipping_state TEXT,
  shipping_zip_code TEXT,
  items JSONB,
  pix_copy_paste TEXT,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index para busca por bestfy_id
CREATE INDEX idx_pix_transactions_bestfy_id ON public.pix_transactions (bestfy_id);

-- Index para busca por status
CREATE INDEX idx_pix_transactions_status ON public.pix_transactions (status);

-- Habilitar RLS
ALTER TABLE public.pix_transactions ENABLE ROW LEVEL SECURITY;

-- Política para permitir leitura pública (necessário para o polling do frontend)
CREATE POLICY "Transações são públicas para leitura por bestfy_id"
ON public.pix_transactions
FOR SELECT
USING (true);

-- Política para permitir inserção via service role (edge functions)
CREATE POLICY "Service role pode inserir transações"
ON public.pix_transactions
FOR INSERT
WITH CHECK (true);

-- Política para permitir atualização via service role (edge functions)
CREATE POLICY "Service role pode atualizar transações"
ON public.pix_transactions
FOR UPDATE
USING (true);

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION public.update_pix_transactions_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_pix_transactions_timestamp
BEFORE UPDATE ON public.pix_transactions
FOR EACH ROW
EXECUTE FUNCTION public.update_pix_transactions_updated_at();

-- Habilitar realtime para a tabela (para atualizações em tempo real)
ALTER PUBLICATION supabase_realtime ADD TABLE public.pix_transactions;