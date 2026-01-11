import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { 
  LogOut, 
  Search, 
  RefreshCw, 
  Package, 
  DollarSign, 
  Clock, 
  CheckCircle2,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CreditCard,
  Eye,
  CloudDownload,
  TrendingUp,
  TrendingDown,
  Timer,
  Activity,
  Target,
  ArrowRight,
  Zap
} from "lucide-react";
import { format, differenceInMinutes, subDays, subHours, isAfter, startOfDay, endOfDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import { toast } from "sonner";

interface Transaction {
  id: string;
  bestfy_id: string;
  amount: number;
  paid_amount: number | null;
  status: string;
  customer_name: string | null;
  customer_email: string | null;
  customer_phone: string | null;
  customer_cpf: string | null;
  shipping_street: string | null;
  shipping_number: string | null;
  shipping_complement: string | null;
  shipping_neighborhood: string | null;
  shipping_city: string | null;
  shipping_state: string | null;
  shipping_zip_code: string | null;
  items: any;
  created_at: string;
  updated_at: string;
  paid_at: string | null;
  pix_copy_paste: string | null;
}

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [periodFilter, setPeriodFilter] = useState("all");
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    checkAuthAndFetch();
  }, []);

  useEffect(() => {
    filterTransactions();
  }, [transactions, searchTerm, statusFilter, periodFilter]);

  // Cálculo de métricas avançadas
  const advancedStats = useMemo(() => {
    const now = new Date();
    
    // Filtrar transações por período para cálculos
    let periodTransactions = [...transactions];
    if (periodFilter !== "all") {
      periodTransactions = transactions.filter(t => {
        const createdAt = new Date(t.created_at);
        switch (periodFilter) {
          case "1h": return isAfter(createdAt, subHours(now, 1));
          case "24h": return isAfter(createdAt, subHours(now, 24));
          case "7d": return isAfter(createdAt, subDays(now, 7));
          case "30d": return isAfter(createdAt, subDays(now, 30));
          case "today": return isAfter(createdAt, startOfDay(now));
          default: return true;
        }
      });
    }

    const total = periodTransactions.length;
    const pending = periodTransactions.filter((t) => t.status === "waiting_payment").length;
    const paid = periodTransactions.filter((t) => t.status === "paid").length;
    const refused = periodTransactions.filter((t) => t.status === "refused" || t.status === "chargedback").length;
    const refunded = periodTransactions.filter((t) => t.status === "refunded").length;
    const totalValue = periodTransactions.reduce((acc, t) => acc + t.amount, 0);
    const paidValue = periodTransactions.filter((t) => t.status === "paid").reduce((acc, t) => acc + t.amount, 0);

    // Taxa de conversão
    const conversionRate = total > 0 ? ((paid / total) * 100) : 0;

    // Checkouts ativos (pendentes na última hora)
    const activeCheckouts = transactions.filter(t => 
      t.status === "waiting_payment" && 
      isAfter(new Date(t.created_at), subHours(now, 1))
    ).length;

    // Tempo médio de conclusão (apenas pagos com paid_at)
    const paidWithTime = periodTransactions.filter(t => t.status === "paid" && t.paid_at);
    let avgCompletionTime = 0;
    if (paidWithTime.length > 0) {
      const totalMinutes = paidWithTime.reduce((acc, t) => {
        const created = new Date(t.created_at);
        const paidAt = new Date(t.paid_at!);
        return acc + differenceInMinutes(paidAt, created);
      }, 0);
      avgCompletionTime = totalMinutes / paidWithTime.length;
    }

    // Ticket médio
    const avgTicket = paid > 0 ? paidValue / paid : 0;

    // Funil de vendas
    const funnel = {
      checkout: total,
      pixGenerated: total, // Todos geraram PIX
      paid: paid,
      abandoned: pending + refused,
    };

    return {
      total,
      pending,
      paid,
      refused,
      refunded,
      totalValue,
      paidValue,
      conversionRate,
      activeCheckouts,
      avgCompletionTime,
      avgTicket,
      funnel
    };
  }, [transactions, periodFilter]);

  const checkAuthAndFetch = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/admin");
      return;
    }

    // Verificar se é admin via edge function
    const { data: adminCheck, error: adminError } = await supabase.functions.invoke("check-admin");

    if (adminError || !adminCheck?.isAdmin) {
      await supabase.auth.signOut();
      navigate("/admin");
      return;
    }

    await fetchTransactions();
    setupRealtimeSubscription();
  };

  const fetchTransactions = async () => {
    setLoading(true);
    
    const { data, error } = await supabase.functions.invoke("admin-transactions");

    if (error) {
      console.error("Erro ao buscar transações:", error);
      toast.error("Erro ao carregar transações");
    } else if (data?.transactions) {
      setTransactions(data.transactions);
      setLastUpdate(new Date());
    }
    setLoading(false);
  };

  const syncWithBestfy = async () => {
    setSyncing(true);
    try {
      const { data, error } = await supabase.functions.invoke("sync-bestfy-transactions");

      if (error) {
        console.error("Erro ao sincronizar:", error);
        toast.error("Erro ao sincronizar com Bestfy");
      } else if (data) {
        toast.success(`Sincronização concluída: ${data.updated} pedidos atualizados`);
        await fetchTransactions();
      }
    } catch (err) {
      console.error("Erro:", err);
      toast.error("Erro ao sincronizar");
    } finally {
      setSyncing(false);
    }
  };

  const setupRealtimeSubscription = () => {
    const channel = supabase
      .channel("transactions-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "pix_transactions",
        },
        () => {
          // Recarregar transações quando houver mudança
          fetchTransactions();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const filterTransactions = () => {
    const now = new Date();
    let filtered = [...transactions];

    // Filtro por período
    if (periodFilter !== "all") {
      filtered = filtered.filter(t => {
        const createdAt = new Date(t.created_at);
        switch (periodFilter) {
          case "1h": return isAfter(createdAt, subHours(now, 1));
          case "24h": return isAfter(createdAt, subHours(now, 24));
          case "7d": return isAfter(createdAt, subDays(now, 7));
          case "30d": return isAfter(createdAt, subDays(now, 30));
          case "today": return isAfter(createdAt, startOfDay(now));
          default: return true;
        }
      });
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.customer_name?.toLowerCase().includes(term) ||
          t.customer_email?.toLowerCase().includes(term) ||
          t.customer_phone?.includes(term) ||
          t.bestfy_id.includes(term)
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((t) => t.status === statusFilter);
    }

    setFilteredTransactions(filtered);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Aprovado</Badge>;
      case "waiting_payment":
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pendente</Badge>;
      case "refused":
      case "chargedback":
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Cancelado</Badge>;
      case "refunded":
        return <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">Reembolsado</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value / 100);
  };

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), "dd/MM/yyyy HH:mm", { locale: ptBR });
  };

  const formatMinutes = (minutes: number) => {
    if (minutes < 60) return `${Math.round(minutes)} min`;
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    return `${hours}h ${mins}min`;
  };

  const getItemsDescription = (items: any) => {
    if (!items) return "N/A";
    if (Array.isArray(items)) {
      return items.map((item: any) => item.title || item.name).join(", ");
    }
    return "N/A";
  };

  const getFunnelPercentage = (value: number, total: number) => {
    return total > 0 ? ((value / total) * 100).toFixed(1) : "0";
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Package className="w-6 h-6 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-white">Painel de Vendas</h1>
              <p className="text-xs text-slate-400">
                Última atualização: {format(lastUpdate, "HH:mm:ss", { locale: ptBR })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {advancedStats.activeCheckouts > 0 && (
              <div className="flex items-center gap-2 bg-green-500/20 px-3 py-1.5 rounded-full animate-pulse">
                <Activity className="w-4 h-4 text-green-400" />
                <span className="text-green-400 text-sm font-medium">
                  {advancedStats.activeCheckouts} checkout{advancedStats.activeCheckouts > 1 ? 's' : ''} ativo{advancedStats.activeCheckouts > 1 ? 's' : ''}
                </span>
              </div>
            )}
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="text-slate-400 hover:text-white"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Quick Period Filters */}
        <div className="flex flex-wrap gap-2">
          {[
            { value: "all", label: "Todo período" },
            { value: "1h", label: "Última hora" },
            { value: "today", label: "Hoje" },
            { value: "24h", label: "24 horas" },
            { value: "7d", label: "7 dias" },
            { value: "30d", label: "30 dias" },
          ].map((period) => (
            <Button
              key={period.value}
              variant={periodFilter === period.value ? "default" : "outline"}
              size="sm"
              onClick={() => setPeriodFilter(period.value)}
              className={periodFilter === period.value 
                ? "bg-primary text-primary-foreground" 
                : "border-slate-600 text-slate-300 hover:bg-slate-700"
              }
            >
              {period.label}
            </Button>
          ))}
        </div>

        {/* Stats Cards - Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                <Package className="w-4 h-4" />
                Total de Pedidos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">{advancedStats.total}</p>
              <p className="text-xs text-slate-500 mt-1">
                {advancedStats.pending} pendentes
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Taxa de Conversão
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <p className={`text-3xl font-bold ${advancedStats.conversionRate >= 5 ? 'text-green-400' : advancedStats.conversionRate >= 2 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {advancedStats.conversionRate.toFixed(1)}%
                </p>
                {advancedStats.conversionRate >= 5 ? (
                  <TrendingUp className="w-4 h-4 text-green-400" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-400" />
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {advancedStats.paid} de {advancedStats.total} convertidos
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                <Timer className="w-4 h-4" />
                Tempo Médio
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">
                {advancedStats.avgCompletionTime > 0 
                  ? formatMinutes(advancedStats.avgCompletionTime) 
                  : "N/A"}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Para conclusão do pagamento
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Ticket Médio
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-400">
                {formatCurrency(advancedStats.avgTicket)}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Por venda aprovada
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Stats Cards - Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Pendentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-yellow-400">{advancedStats.pending}</p>
              <p className="text-xs text-slate-500 mt-1">
                {formatCurrency(advancedStats.pending > 0 ? advancedStats.totalValue - advancedStats.paidValue : 0)} em espera
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Aprovados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-400">{advancedStats.paid}</p>
              <p className="text-xs text-slate-500 mt-1">
                {advancedStats.refunded} reembolsados
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Valor Aprovado
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-400">{formatCurrency(advancedStats.paidValue)}</p>
              <p className="text-xs text-slate-500 mt-1">
                Total: {formatCurrency(advancedStats.totalValue)}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Checkouts Ativos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-3xl font-bold ${advancedStats.activeCheckouts > 0 ? 'text-green-400' : 'text-slate-500'}`}>
                {advancedStats.activeCheckouts}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Última hora
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Sales Funnel */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="w-5 h-5" />
              Funil de Vendas
            </CardTitle>
            <CardDescription className="text-slate-400">
              Visualização do fluxo de conversão
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Funil Visual */}
            <div className="space-y-3">
              {/* Checkout Iniciado */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300 flex items-center gap-2">
                    <Package className="w-4 h-4" />
                    Checkouts Iniciados
                  </span>
                  <span className="text-white font-medium">{advancedStats.funnel.checkout}</span>
                </div>
                <div className="relative">
                  <Progress value={100} className="h-8 bg-slate-700" />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                    100%
                  </span>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowRight className="w-4 h-4 text-slate-500 rotate-90" />
              </div>

              {/* PIX Gerado */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300 flex items-center gap-2">
                    <CreditCard className="w-4 h-4" />
                    PIX Gerado
                  </span>
                  <span className="text-white font-medium">{advancedStats.funnel.pixGenerated}</span>
                </div>
                <div className="relative">
                  <Progress 
                    value={Number(getFunnelPercentage(advancedStats.funnel.pixGenerated, advancedStats.funnel.checkout))} 
                    className="h-8 bg-slate-700" 
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                    {getFunnelPercentage(advancedStats.funnel.pixGenerated, advancedStats.funnel.checkout)}%
                  </span>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowRight className="w-4 h-4 text-slate-500 rotate-90" />
              </div>

              {/* Pagamento Aprovado */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-green-400 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Pagamento Aprovado
                  </span>
                  <span className="text-green-400 font-medium">{advancedStats.funnel.paid}</span>
                </div>
                <div className="relative">
                  <Progress 
                    value={Number(getFunnelPercentage(advancedStats.funnel.paid, advancedStats.funnel.checkout))} 
                    className="h-8 bg-slate-700 [&>div]:bg-green-500" 
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                    {getFunnelPercentage(advancedStats.funnel.paid, advancedStats.funnel.checkout)}%
                  </span>
                </div>
              </div>

              {/* Abandonados */}
              <div className="mt-4 p-3 bg-slate-700/30 rounded-lg">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-red-400 flex items-center gap-2">
                    <TrendingDown className="w-4 h-4" />
                    Abandonados / Recusados
                  </span>
                  <span className="text-red-400 font-medium">
                    {advancedStats.funnel.abandoned} ({getFunnelPercentage(advancedStats.funnel.abandoned, advancedStats.funnel.checkout)}%)
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  placeholder="Buscar por nome, email, telefone ou ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48 bg-slate-700/50 border-slate-600 text-white">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="all">Todos os Status</SelectItem>
                  <SelectItem value="waiting_payment">Pendente</SelectItem>
                  <SelectItem value="paid">Aprovado</SelectItem>
                  <SelectItem value="refused">Cancelado</SelectItem>
                  <SelectItem value="refunded">Reembolsado</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                onClick={syncWithBestfy}
                disabled={syncing}
                className="border-green-600 text-green-400 hover:bg-green-900/30"
              >
                <CloudDownload className={`w-4 h-4 mr-2 ${syncing ? "animate-pulse" : ""}`} />
                {syncing ? "Sincronizando..." : "Sincronizar Bestfy"}
              </Button>
              <Button
                variant="outline"
                onClick={fetchTransactions}
                disabled={loading}
                className="border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                Atualizar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Transactions Table */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Pedidos ({filteredTransactions.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">ID</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">Cliente</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">Produto</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">Valor</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">Status</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">Data</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <span className="text-slate-300 font-mono text-sm">
                          #{transaction.bestfy_id}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-white font-medium">{transaction.customer_name || "N/A"}</p>
                          <p className="text-slate-400 text-sm">{transaction.customer_email || "N/A"}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-slate-300 text-sm">
                          {getItemsDescription(transaction.items)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-white font-medium">
                          {formatCurrency(transaction.amount)}
                        </span>
                      </td>
                      <td className="py-3 px-4">{getStatusBadge(transaction.status)}</td>
                      <td className="py-3 px-4">
                        <span className="text-slate-400 text-sm">
                          {formatDate(transaction.created_at)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedTransaction(transaction)}
                          className="text-slate-400 hover:text-white"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {filteredTransactions.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-400">
                        {loading ? "Carregando..." : "Nenhum pedido encontrado"}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Transaction Detail Modal */}
      <Dialog open={!!selectedTransaction} onOpenChange={() => setSelectedTransaction(null)}>
        <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Pedido #{selectedTransaction?.bestfy_id}
            </DialogTitle>
          </DialogHeader>

          {selectedTransaction && (
            <div className="space-y-6">
              {/* Status */}
              <div className="flex items-center justify-between">
                {getStatusBadge(selectedTransaction.status)}
                <span className="text-2xl font-bold text-white">
                  {formatCurrency(selectedTransaction.amount)}
                </span>
              </div>

              <Separator className="bg-slate-700" />

              {/* Cliente */}
              <div className="space-y-3">
                <h3 className="font-semibold text-slate-300 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Informações do Cliente
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-400">Nome</p>
                    <p className="text-white">{selectedTransaction.customer_name || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">CPF</p>
                    <p className="text-white">{selectedTransaction.customer_cpf || "N/A"}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <p className="text-white">{selectedTransaction.customer_email || "N/A"}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <p className="text-white">{selectedTransaction.customer_phone || "N/A"}</p>
                  </div>
                </div>
              </div>

              <Separator className="bg-slate-700" />

              {/* Endereço */}
              <div className="space-y-3">
                <h3 className="font-semibold text-slate-300 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Endereço de Entrega
                </h3>
                <div className="text-sm">
                  <p className="text-white">
                    {selectedTransaction.shipping_street}, {selectedTransaction.shipping_number}
                    {selectedTransaction.shipping_complement && ` - ${selectedTransaction.shipping_complement}`}
                  </p>
                  <p className="text-slate-400">
                    {selectedTransaction.shipping_neighborhood} - {selectedTransaction.shipping_city}/{selectedTransaction.shipping_state}
                  </p>
                  <p className="text-slate-400">CEP: {selectedTransaction.shipping_zip_code}</p>
                </div>
              </div>

              <Separator className="bg-slate-700" />

              {/* Produto */}
              <div className="space-y-3">
                <h3 className="font-semibold text-slate-300 flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Produto
                </h3>
                <p className="text-white">{getItemsDescription(selectedTransaction.items)}</p>
              </div>

              <Separator className="bg-slate-700" />

              {/* Pagamento */}
              <div className="space-y-3">
                <h3 className="font-semibold text-slate-300 flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  Informações de Pagamento
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-400">Método</p>
                    <p className="text-white">PIX</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Status</p>
                    {getStatusBadge(selectedTransaction.status)}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-slate-400">Criado em</p>
                      <p className="text-white">{formatDate(selectedTransaction.created_at)}</p>
                    </div>
                  </div>
                  {selectedTransaction.paid_at && (
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      <div>
                        <p className="text-slate-400">Pago em</p>
                        <p className="text-green-400">{formatDate(selectedTransaction.paid_at)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
