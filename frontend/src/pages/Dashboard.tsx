import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../lib/api';
import {
  FiShoppingCart,
  FiDollarSign,
  FiUsers,
  FiTrendingUp,
  FiTrendingDown,
  FiPackage,
  FiAlertCircle,
} from 'react-icons/fi';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface DashboardData {
  orders: { total: number; growth: string };
  revenue: { total: number; growth: string };
  customers: { total: number; growth: string };
  avgTicket: { value: number };
  ordersByStatus: Array<{ status: string; count: number }>;
}

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [revenueTrends, setRevenueTrends] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [dashboardRes, trendsRes, productsRes] = await Promise.all([
        api.get('/analytics/dashboard'),
        api.get('/analytics/revenue-trends?months=6'),
        api.get('/analytics/top-products?limit=5'),
      ]);

      setData(dashboardRes.data);
      setRevenueTrends(trendsRes.data);
      setTopProducts(productsRes.data);
    } catch (error: any) {
      toast.error('Erro ao carregar dados do dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card h-32 bg-gray-200" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card h-96 bg-gray-200" />
          <div className="card h-96 bg-gray-200" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Visão geral do seu negócio</p>
      </div>

      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Pedidos */}
        <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiShoppingCart className="w-6 h-6" />
            </div>
            <div
              className={`flex items-center gap-1 text-sm ${
                parseFloat(data?.orders.growth || '0') >= 0
                  ? 'text-green-100'
                  : 'text-red-100'
              }`}
            >
              {parseFloat(data?.orders.growth || '0') >= 0 ? (
                <FiTrendingUp />
              ) : (
                <FiTrendingDown />
              )}
              <span>{data?.orders.growth}%</span>
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-1">{data?.orders.total || 0}</h3>
          <p className="text-primary-100">Pedidos este mês</p>
        </div>

        {/* Receita */}
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiDollarSign className="w-6 h-6" />
            </div>
            <div
              className={`flex items-center gap-1 text-sm ${
                parseFloat(data?.revenue.growth || '0') >= 0
                  ? 'text-green-100'
                  : 'text-red-100'
              }`}
            >
              {parseFloat(data?.revenue.growth || '0') >= 0 ? (
                <FiTrendingUp />
              ) : (
                <FiTrendingDown />
              )}
              <span>{data?.revenue.growth}%</span>
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-1">
            R$ {(data?.revenue.total || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </h3>
          <p className="text-green-100">Receita este mês</p>
        </div>

        {/* Clientes */}
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiUsers className="w-6 h-6" />
            </div>
            <div
              className={`flex items-center gap-1 text-sm ${
                parseFloat(data?.customers.growth || '0') >= 0
                  ? 'text-green-100'
                  : 'text-red-100'
              }`}
            >
              {parseFloat(data?.customers.growth || '0') >= 0 ? (
                <FiTrendingUp />
              ) : (
                <FiTrendingDown />
              )}
              <span>{data?.customers.growth}%</span>
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-1">{data?.customers.total || 0}</h3>
          <p className="text-blue-100">Novos clientes</p>
        </div>

        {/* Ticket Médio */}
        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiPackage className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-1">
            R$ {(data?.avgTicket.value || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </h3>
          <p className="text-purple-100">Ticket médio</p>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tendência de Receita */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Tendência de Receita</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value: any) =>
                  `R$ ${parseFloat(value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
                }
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#f97316"
                strokeWidth={2}
                name="Receita"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pedidos por Status */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Pedidos por Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data?.ordersByStatus || []}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.status}: ${entry.count}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="count"
              >
                {(data?.ordersByStatus || []).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Produtos */}
        <div className="card lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Top 5 Produtos Mais Vendidos</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProducts}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip
                formatter={(value: any) =>
                  `R$ ${parseFloat(value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
                }
              />
              <Legend />
              <Bar dataKey="totalRevenue" fill="#f97316" name="Receita Total" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Alertas */}
      <div className="card bg-yellow-50 border-yellow-200">
        <div className="flex items-start gap-3">
          <FiAlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-yellow-900 mb-1">Alertas do Sistema</h3>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• Verifique produtos com estoque baixo</li>
              <li>• 3 metas próximas do vencimento</li>
              <li>• 2 campanhas ativas necessitam de atualização de métricas</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
