import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../lib/api';
import { FiPlus, FiEye, FiFilter } from 'react-icons/fi';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const statusConfig: any = {
  pendente: { label: 'Pendente', class: 'badge-warning' },
  confirmado: { label: 'Confirmado', class: 'badge-info' },
  preparando: { label: 'Preparando', class: 'badge-primary' },
  pronto: { label: 'Pronto', class: 'badge-success' },
  entregue: { label: 'Entregue', class: 'badge-success' },
  cancelado: { label: 'Cancelado', class: 'badge-danger' },
};

const paymentStatusConfig: any = {
  pendente: { label: 'Pendente', class: 'badge-warning' },
  pago: { label: 'Pago', class: 'badge-success' },
  parcial: { label: 'Parcial', class: 'badge-info' },
  reembolsado: { label: 'Reembolsado', class: 'badge-danger' },
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('todos');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get('/orders');
      setOrders(response.data.orders);
    } catch (error) {
      toast.error('Erro ao carregar pedidos');
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = filter === 'todos'
    ? orders
    : orders.filter((order: any) => order.status === filter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pedidos</h1>
          <p className="text-gray-500 mt-1">Gerencie todos os pedidos</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <FiPlus /> Novo Pedido
        </button>
      </div>

      {/* Filtros */}
      <div className="card">
        <div className="flex items-center gap-2 flex-wrap">
          <FiFilter className="text-gray-400" />
          <button
            onClick={() => setFilter('todos')}
            className={`btn text-sm ${filter === 'todos' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Todos
          </button>
          <button
            onClick={() => setFilter('pendente')}
            className={`btn text-sm ${filter === 'pendente' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Pendentes
          </button>
          <button
            onClick={() => setFilter('confirmado')}
            className={`btn text-sm ${filter === 'confirmado' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Confirmados
          </button>
          <button
            onClick={() => setFilter('preparando')}
            className={`btn text-sm ${filter === 'preparando' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Preparando
          </button>
          <button
            onClick={() => setFilter('entregue')}
            className={`btn text-sm ${filter === 'entregue' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Entregues
          </button>
        </div>
      </div>

      {/* Lista de Pedidos */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pedido
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pagamento
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-20" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-32" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-16" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-20" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-20" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-24" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-24" /></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-16" /></td>
                  </tr>
                ))
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                    Nenhum pedido encontrado
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order: any) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{order.orderNumber}</div>
                      {order.chatbotSource && (
                        <span className="text-xs text-blue-600">🤖 Chatbot</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{order.customer?.name}</div>
                      <div className="text-xs text-gray-500">{order.customer?.phone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="badge badge-info capitalize">{order.type}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`badge ${statusConfig[order.status]?.class}`}>
                        {statusConfig[order.status]?.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`badge ${paymentStatusConfig[order.paymentStatus]?.class}`}>
                        {paymentStatusConfig[order.paymentStatus]?.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">
                        R$ {parseFloat(order.total).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(new Date(order.createdAt), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="text-primary-600 hover:text-primary-900">
                        <FiEye className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
