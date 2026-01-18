import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../lib/api';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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
import { FiAlertTriangle } from 'react-icons/fi';

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function Analytics() {
  const [revenueTrends, setRevenueTrends] = useState([]);
  const [salesByProduct, setSalesByProduct] = useState([]);
  const [salesByCategory, setSalesByCategory] = useState([]);
  const [lowSalesPeriods, setLowSalesPeriods] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const [trendsRes, productsRes, categoriesRes, lowSalesRes] = await Promise.all([
        api.get('/analytics/revenue-trends?months=12'),
        api.get('/analytics/sales-by-product'),
        api.get('/analytics/sales-by-category'),
        api.get('/analytics/low-sales-periods?months=12'),
      ]);

      setRevenueTrends(trendsRes.data);
      setSalesByProduct(productsRes.data.slice(0, 10));
      setSalesByCategory(categoriesRes.data);
      setLowSalesPeriods(lowSalesRes.data);
    } catch (error) {
      toast.error('Erro ao carregar analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 bg-gray-200 rounded w-48" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card h-96 bg-gray-200" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-500 mt-1">Análises avançadas e insights do negócio</p>
      </div>

      {/* Alerta de Períodos de Baixa Venda */}
      {lowSalesPeriods?.lowSalesPeriods?.length > 0 && (
        <div className="card bg-yellow-50 border-yellow-200">
          <div className="flex items-start gap-3">
            <FiAlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-yellow-900 mb-2">Períodos de Baixa Venda Identificados</h3>
              <p className="text-sm text-yellow-800 mb-3">
                Os seguintes meses tiveram vendas abaixo de 50% da média:
              </p>
              <div className="space-y-1">
                {lowSalesPeriods.lowSalesPeriods.map((period: any, index: number) => (
                  <div key={index} className="text-sm text-yellow-800">
                    • <strong>{period.month}</strong>: R${' '}
                    {period.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} ({period.orderCount}{' '}
                    pedidos)
                  </div>
                ))}
              </div>
              <p className="text-sm text-yellow-700 mt-3">
                💡 <strong>Recomendação:</strong> Considere criar campanhas de marketing ou promoções para esses
                períodos
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tendência de Receita Anual */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Tendência de Receita (12 meses)</h3>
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
              <Line type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={2} name="Receita" />
              <Line type="monotone" dataKey="avgTicket" stroke="#3b82f6" strokeWidth={2} name="Ticket Médio" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Vendas por Categoria */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Vendas por Categoria</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={salesByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.category}: R$ ${entry.total.toFixed(0)}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="total"
              >
                {salesByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: any) =>
                  `R$ ${parseFloat(value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
                }
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top 10 Produtos */}
        <div className="card lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Top 10 Produtos Mais Vendidos</h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={salesByProduct} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={150} />
              <Tooltip
                formatter={(value: any, name: string) => {
                  if (name === 'Receita Total') {
                    return `R$ ${parseFloat(value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
                  }
                  return value;
                }}
              />
              <Legend />
              <Bar dataKey="totalRevenue" fill="#f97316" name="Receita Total" />
              <Bar dataKey="totalQuantity" fill="#3b82f6" name="Quantidade" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
