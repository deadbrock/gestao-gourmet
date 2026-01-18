import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../lib/api';
import { FiPlus, FiTarget, FiTrendingUp } from 'react-icons/fi';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const typeConfig: any = {
  financeira: { label: 'Financeira', icon: '💰', color: 'text-green-600' },
  vendas: { label: 'Vendas', icon: '📈', color: 'text-blue-600' },
  clientes: { label: 'Clientes', icon: '👥', color: 'text-purple-600' },
  produtos: { label: 'Produtos', icon: '📦', color: 'text-orange-600' },
  personalizada: { label: 'Personalizada', icon: '🎯', color: 'text-gray-600' },
};

const priorityConfig: any = {
  baixa: { label: 'Baixa', class: 'badge-info' },
  media: { label: 'Média', class: 'badge-warning' },
  alta: { label: 'Alta', class: 'badge-danger' },
  critica: { label: 'Crítica', class: 'badge-danger' },
};

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ativa');

  useEffect(() => {
    loadGoals();
  }, [filter]);

  const loadGoals = async () => {
    try {
      setLoading(true);
      const url = filter === 'todas' ? '/goals' : `/goals/status/${filter}`;
      const response = await api.get(url);
      setGoals(filter === 'todas' ? response.data.goals : response.data);
    } catch (error) {
      toast.error('Erro ao carregar metas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Metas</h1>
          <p className="text-gray-500 mt-1">Acompanhe suas metas e objetivos</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <FiPlus /> Nova Meta
        </button>
      </div>

      {/* Filtros */}
      <div className="card">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setFilter('ativa')}
            className={`btn text-sm ${filter === 'ativa' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Ativas
          </button>
          <button
            onClick={() => setFilter('concluida')}
            className={`btn text-sm ${filter === 'concluida' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Concluídas
          </button>
          <button
            onClick={() => setFilter('atrasada')}
            className={`btn text-sm ${filter === 'atrasada' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Atrasadas
          </button>
          <button
            onClick={() => setFilter('todas')}
            className={`btn text-sm ${filter === 'todas' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Todas
          </button>
        </div>
      </div>

      {/* Lista de Metas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card animate-pulse h-64">
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-20 bg-gray-200 rounded" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          ))
        ) : goals.length === 0 ? (
          <div className="col-span-full card text-center py-12">
            <FiTarget className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhuma meta encontrada</h3>
            <p className="text-gray-500">Crie suas primeiras metas para acompanhar seu progresso</p>
          </div>
        ) : (
          goals.map((goal: any) => {
            const typeInfo = typeConfig[goal.type] || typeConfig.personalizada;
            const progress = parseFloat(goal.progress);
            const isLate = new Date(goal.endDate) < new Date() && goal.status === 'ativa';

            return (
              <div key={goal.id} className="card hover:shadow-lg transition-shadow">
                {/* Cabeçalho */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{typeInfo.icon}</span>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900">{goal.name}</h3>
                      <span className={`text-sm ${typeInfo.color}`}>{typeInfo.label}</span>
                    </div>
                  </div>
                  <span className={`badge ${priorityConfig[goal.priority].class}`}>
                    {priorityConfig[goal.priority].label}
                  </span>
                </div>

                {/* Descrição */}
                {goal.description && (
                  <p className="text-sm text-gray-600 mb-4">{goal.description}</p>
                )}

                {/* Progresso */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Progresso</span>
                    <span className="text-sm font-bold text-primary-600">{progress.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        progress >= 100
                          ? 'bg-green-500'
                          : progress >= 75
                          ? 'bg-blue-500'
                          : progress >= 50
                          ? 'bg-yellow-500'
                          : 'bg-orange-500'
                      }`}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Valores */}
                <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Atual</div>
                    <div className="text-lg font-bold text-gray-900">
                      {goal.unit === 'reais' && 'R$ '}
                      {parseFloat(goal.currentValue).toLocaleString('pt-BR')}
                      {goal.unit === 'percentual' && '%'}
                    </div>
                  </div>
                  <div className="text-gray-400">
                    <FiTrendingUp className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500 mb-1">Meta</div>
                    <div className="text-lg font-bold text-primary-600">
                      {goal.unit === 'reais' && 'R$ '}
                      {parseFloat(goal.targetValue).toLocaleString('pt-BR')}
                      {goal.unit === 'percentual' && '%'}
                    </div>
                  </div>
                </div>

                {/* Datas */}
                <div className="flex items-center justify-between text-sm text-gray-600 pt-4 border-t border-gray-200">
                  <span>Início: {format(new Date(goal.startDate), 'dd/MM/yyyy', { locale: ptBR })}</span>
                  <span className={isLate ? 'text-red-600 font-semibold' : ''}>
                    Fim: {format(new Date(goal.endDate), 'dd/MM/yyyy', { locale: ptBR })}
                  </span>
                </div>

                {/* Status */}
                <div className="mt-3">
                  <span
                    className={`badge ${
                      goal.status === 'ativa'
                        ? 'badge-success'
                        : goal.status === 'concluida'
                        ? 'badge-info'
                        : goal.status === 'atrasada'
                        ? 'badge-danger'
                        : 'badge-warning'
                    }`}
                  >
                    {goal.status.charAt(0).toUpperCase() + goal.status.slice(1)}
                  </span>
                  {isLate && (
                    <span className="ml-2 text-xs text-red-600">⚠️ Prazo vencido</span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
