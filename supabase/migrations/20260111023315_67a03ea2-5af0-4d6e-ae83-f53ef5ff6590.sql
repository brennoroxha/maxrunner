-- Remover políticas RLS permissivas existentes
DROP POLICY IF EXISTS "Transações são públicas para leitura por bestfy_id" ON public.pix_transactions;
DROP POLICY IF EXISTS "Service role pode inserir transações" ON public.pix_transactions;
DROP POLICY IF EXISTS "Service role pode atualizar transações" ON public.pix_transactions;

-- Criar políticas restritivas que só permitem acesso via service_role
-- Nota: service_role bypassa RLS automaticamente, então essas políticas
-- garantem que usuários anônimos/autenticados NÃO tenham acesso

-- Bloquear SELECT para todos (service_role ainda pode acessar)
CREATE POLICY "Bloquear leitura pública"
ON public.pix_transactions
FOR SELECT
TO anon, authenticated
USING (false);

-- Bloquear INSERT para todos (service_role ainda pode acessar)
CREATE POLICY "Bloquear inserção pública"
ON public.pix_transactions
FOR INSERT
TO anon, authenticated
WITH CHECK (false);

-- Bloquear UPDATE para todos (service_role ainda pode acessar)
CREATE POLICY "Bloquear atualização pública"
ON public.pix_transactions
FOR UPDATE
TO anon, authenticated
USING (false);

-- Bloquear DELETE para todos (service_role ainda pode acessar)
CREATE POLICY "Bloquear exclusão pública"
ON public.pix_transactions
FOR DELETE
TO anon, authenticated
USING (false);