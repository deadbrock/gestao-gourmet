import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../lib/api';
import { FiPlus, FiRadio, FiTrendingUp, FiEye, FiMousePointer, FiUsers, FiDollarSign } from 'react-icons/fi';

const typeConfig: any = {
  facebook: { label: 'Facebook', icon: '📘', color: 'text-blue-600' },
  instagram: { label: 'Instagram', icon: '📷', color: 'text-pink-600' },
  google: { label: 'Google Ads', icon: '🔍', color: 'text-red-600' },
  whatsapp: { label: 'WhatsApp', icon: '💬', color: 'text-green-600' },
  email: { label: 'Email', icon: '📧', color: 'text-gray-600' },
  sms: { label: 'SMS', icon: '📱', color: 'text-purple-600' },
  multipla: { label: 'Múltipla', icon: '🎯', color: 'text-orange-600' },
};

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'facebook',
    status: 'rascunho',
    objective: 'sales',
    budget: '',
    startDate: '',
    endDate: '',
    targetAudience: '',
  });

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    try {
      setLoading(true);
      const [campaignsRes, summaryRes] = await Promise.all([
        api.get('/campaigns'),
        api.get('/campaigns/performance/summary'),
      ]);

      setCampaigns(campaignsRes.data.campaigns);
      setSummary(summaryRes.data.summary);
    } catch (error) {
      toast.error('Erro ao carregar campanhas');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/campaigns', formData);
      toast.success('Campanha criada com sucesso!');
      setShowModal(false);
      setFormData({
        name: '',
        description: '',
        type: 'facebook',
        status: 'rascunho',
        objective: 'sales',
        budget: '',
        startDate: '',
        endDate: '',
        targetAudience: '',
      });
      loadCampaigns();
    } catch (error) {
      toast.error('Erro ao criar campanha');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Campanhas de Marketing</h1>
          <p className="text-gray-500 mt-1">Gerencie suas campanhas e acompanhe o desempenho</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="btn btn-primary flex items-center gap-2"
        >
          <FiPlus /> Nova Campanha
        </button>
      </div>

      {/* Modal de Criar Campanha */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Nova Campanha</h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FiPlus className="w-6 h-6 transform rotate-45" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome da Campanha *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input"
                  placeholder="Ex: Black Friday 2026"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input"
                  rows={3}
                  placeholder="Descreva os objetivos da campanha..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Canal *
                  </label>
                  <select
                    required
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="input"
                  >
                    <option value="facebook">📘 Facebook</option>
                    <option value="instagram">📷 Instagram</option>
                    <option value="google">🔍 Google Ads</option>
                    <option value="whatsapp">💬 WhatsApp</option>
                    <option value="email">📧 Email</option>
                    <option value="sms">📱 SMS</option>
                    <option value="multipla">🎯 Múltipla</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Objetivo *
                  </label>
                  <select
                    required
                    value={formData.objective}
                    onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
                    className="input"
                  >
                    <option value="awareness">Reconhecimento</option>
                    <option value="engagement">Engajamento</option>
                    <option value="leads">Geração de Leads</option>
                    <option value="sales">Vendas</option>
                    <option value="traffic">Tráfego</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Orçamento (R$) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="input"
                    placeholder="1000.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status *
                  </label>
                  <select
                    required
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="input"
                  >
                    <option value="rascunho">Rascunho</option>
                    <option value="agendada">Agendada</option>
                    <option value="ativa">Ativa</option>
                    <option value="pausada">Pausada</option>
                    <option value="concluida">Concluída</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data de Início *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data de Término
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="input"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Público-Alvo
                </label>
                <textarea
                  value={formData.targetAudience}
                  onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                  className="input"
                  rows={2}
                  placeholder="Ex: Adultos 25-45 anos, interessados em alimentação gourmet..."
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 btn btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 btn btn-primary"
                >
                  Criar Campanha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Resumo de Performance */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex items-center gap-2 mb-2">
              <FiEye className="w-5 h-5" />
              <span className="text-sm font-medium">Impressões</span>
            </div>
            <h3 className="text-2xl font-bold">{summary.totalImpressions.toLocaleString('pt-BR')}</h3>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-center gap-2 mb-2">
              <FiMousePointer className="w-5 h-5" />
              <span className="text-sm font-medium">Cliques</span>
            </div>
            <h3 className="text-2xl font-bold">{summary.totalClicks.toLocaleString('pt-BR')}</h3>
          </div>

          <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex items-center gap-2 mb-2">
              <FiTrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium">Conversões</span>
            </div>
            <h3 className="text-2xl font-bold">{summary.totalConversions.toLocaleString('pt-BR')}</h3>
          </div>

          <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <div className="flex items-center gap-2 mb-2">
              <FiUsers className="w-5 h-5" />
              <span className="text-sm font-medium">Alcance</span>
            </div>
            <h3 className="text-2xl font-bold">{summary.totalReach.toLocaleString('pt-BR')}</h3>
          </div>

          <div className="card bg-gradient-to-br from-red-500 to-red-600 text-white">
            <div className="flex items-center gap-2 mb-2">
              <FiDollarSign className="w-5 h-5" />
              <span className="text-sm font-medium">Investido</span>
            </div>
            <h3 className="text-2xl font-bold">
              R$ {summary.totalSpent.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
            </h3>
          </div>
        </div>
      )}

      {/* Métricas Médias */}
      {summary && (
        <div className="card">
          <h3 className="font-semibold mb-4">Métricas Médias</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">{summary.avgCtr.toFixed(2)}%</div>
              <div className="text-sm text-gray-600 mt-1">CTR Médio</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">
                R$ {summary.avgCpc.toFixed(2)}
              </div>
              <div className="text-sm text-gray-600 mt-1">CPC Médio</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600">{summary.avgRoi.toFixed(1)}%</div>
              <div className="text-sm text-gray-600 mt-1">ROI Médio</div>
            </div>
          </div>
        </div>
      )}

      {/* Lista de Campanhas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card animate-pulse h-64">
              <div className="h-full bg-gray-200 rounded" />
            </div>
          ))
        ) : campaigns.length === 0 ? (
          <div className="col-span-full card text-center py-12">
            <FiRadio className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhuma campanha encontrada</h3>
            <p className="text-gray-500">Crie suas primeiras campanhas de marketing</p>
          </div>
        ) : (
          campaigns.map((campaign: any) => {
            const typeInfo = typeConfig[campaign.type] || typeConfig.multipla;

            return (
              <div key={campaign.id} className="card hover:shadow-lg transition-shadow">
                {/* Cabeçalho */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{typeInfo.icon}</span>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900">{campaign.name}</h3>
                      <span className={`text-sm ${typeInfo.color}`}>{typeInfo.label}</span>
                    </div>
                  </div>
                  <span
                    className={`badge ${
                      campaign.status === 'ativa'
                        ? 'badge-success'
                        : campaign.status === 'pausada'
                        ? 'badge-warning'
                        : campaign.status === 'concluida'
                        ? 'badge-info'
                        : 'badge-secondary'
                    }`}
                  >
                    {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                  </span>
                </div>

                {/* Descrição */}
                {campaign.description && (
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{campaign.description}</p>
                )}

                {/* Métricas */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">Impressões</div>
                    <div className="text-lg font-bold">{campaign.impressions.toLocaleString('pt-BR')}</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">Cliques</div>
                    <div className="text-lg font-bold">{campaign.clicks.toLocaleString('pt-BR')}</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">CTR</div>
                    <div className="text-lg font-bold text-blue-600">{parseFloat(campaign.ctr).toFixed(2)}%</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">Conversões</div>
                    <div className="text-lg font-bold text-green-600">{campaign.conversions}</div>
                  </div>
                </div>

                {/* Budget */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div>
                    <div className="text-xs text-gray-500">Gasto / Orçamento</div>
                    <div className="text-sm font-semibold">
                      R$ {parseFloat(campaign.spent).toFixed(2)} / R${' '}
                      {parseFloat(campaign.budget).toFixed(2)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">ROI</div>
                    <div
                      className={`text-lg font-bold ${
                        parseFloat(campaign.roi) >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {parseFloat(campaign.roi).toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
