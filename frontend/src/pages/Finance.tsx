import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../lib/api';
import { FiPlus, FiTrendingUp, FiTrendingDown, FiDollarSign } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Finance() {
  const [summary, setSummary] = useState<any>(null);
  const [monthlyData, setMonthlyData] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFinanceData();
  }, []);

  const loadFinanceData = async () => {
    try {
      setLoading(true);
      const [summaryRes, monthlyRes, transactionsRes] = await Promise.all([
        api.get('/finance/summary'),
        api.get('/finance/monthly-report?months=6'),
        api.get('/finance/transactions?limit=10'),
      ]);

      setSummary(summaryRes.data);
      setMonthlyData(monthlyRes.data);
      setTransactions(transactionsRes.data.transactions);
    } catch (error) {
      toast.error('Erro ao carregar dados financeiros');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Financeiro</h1>
          <p className="text-gray-500 mt-1">Controle completo de receitas e despesas</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <FiPlus /> Nova Transação
        </button>
      </div>

      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiTrendingUp className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium">Receitas</span>
          </div>
          <h3 className="text-3xl font-bold">
            R$ {summary ? parseFloat(summary.totalRevenue).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '0,00'}
          </h3>
        </div>

        <div className="card bg-gradient-to-br from-red-500 to-red-600 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiTrendingDown className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium">Despesas</span>
          </div>
          <h3 className="text-3xl font-bold">
            R$ {summary ? parseFloat(summary.totalExpense).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '0,00'}
          </h3>
        </div>

        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiDollarSign className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium">Lucro Líquido</span>
          </div>
          <h3 className="text-3xl font-bold">
            R$ {summary ? parseFloat(summary.profit).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '0,00'}
          </h3>
        </div>

        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <FiTrendingUp className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium">Margem de Lucro</span>
          </div>
          <h3 className="text-3xl font-bold">
            {summary ? summary.profitMargin : '0'}%
          </h3>
        </div>
      </div>

      {/* Gráfico de Fluxo de Caixa */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Fluxo de Caixa Mensal</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value: any) =>
                `R$ ${parseFloat(value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
              }
            />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="Receitas" />
            <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} name="Despesas" />
            <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={2} name="Lucro" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Últimas Transações */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Últimas Transações</h3>
        <div className="space-y-3">
          {transactions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Nenhuma transação encontrada</p>
          ) : (
            transactions.map((transaction: any) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-lg ${
                      transaction.type === 'receita'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-red-100 text-red-600'
                    }`}
                  >
                    {transaction.type === 'receita' ? <FiTrendingUp /> : <FiTrendingDown />}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{transaction.description}</h4>
                    <p className="text-sm text-gray-500">{transaction.category}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(transaction.date).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-lg font-bold ${
                      transaction.type === 'receita' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {transaction.type === 'receita' ? '+' : '-'} R${' '}
                    {parseFloat(transaction.amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </div>
                  <span
                    className={`badge ${
                      transaction.status === 'confirmado' ? 'badge-success' : 'badge-warning'
                    }`}
                  >
                    {transaction.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
