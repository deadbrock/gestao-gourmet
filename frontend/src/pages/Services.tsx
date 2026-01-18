import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../lib/api';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiTruck } from 'react-icons/fi';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      const response = await api.get('/services');
      setServices(response.data.services);
    } catch (error) {
      toast.error('Erro ao carregar serviços');
    } finally {
      setLoading(false);
    }
  };

  const getServiceTypeLabel = (type: string) => {
    const types: any = {
      aluguel_carrinho: 'Aluguel de Carrinho',
      aluguel_estande: 'Aluguel de Estande',
      evento: 'Evento',
      personalizado: 'Personalizado',
    };
    return types[type] || type;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Serviços</h1>
          <p className="text-gray-500 mt-1">Gerencie serviços de aluguel e eventos</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <FiPlus /> Novo Serviço
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card animate-pulse h-64">
              <div className="bg-gray-200 h-full rounded" />
            </div>
          ))
        ) : services.length === 0 ? (
          <div className="col-span-full card text-center py-12">
            <FiTruck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhum serviço encontrado</h3>
            <p className="text-gray-500">Adicione seus primeiros serviços</p>
          </div>
        ) : (
          services.map((service: any) => (
            <div key={service.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">{service.name}</h3>
                  <span className="badge badge-info">{getServiceTypeLabel(service.type)}</span>
                </div>
                {!service.active && (
                  <span className="badge badge-danger">Inativo</span>
                )}
              </div>

              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{service.description}</p>

              <div className="space-y-2 mb-4">
                {service.pricePerHour && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Por hora:</span>
                    <span className="font-semibold">R$ {parseFloat(service.pricePerHour).toFixed(2)}</span>
                  </div>
                )}
                {service.pricePerDay && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Por dia:</span>
                    <span className="font-semibold">R$ {parseFloat(service.pricePerDay).toFixed(2)}</span>
                  </div>
                )}
                {service.pricePerEvent && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Por evento:</span>
                    <span className="font-semibold">R$ {parseFloat(service.pricePerEvent).toFixed(2)}</span>
                  </div>
                )}
                {service.deposit > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Caução:</span>
                    <span className="font-semibold text-yellow-600">R$ {parseFloat(service.deposit).toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <button className="flex-1 btn btn-secondary text-sm flex items-center justify-center gap-1">
                  <FiEdit2 className="w-4 h-4" /> Editar
                </button>
                <button className="btn btn-danger text-sm p-2">
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
