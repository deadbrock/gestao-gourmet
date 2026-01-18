import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import {
  FiHome,
  FiPackage,
  FiShoppingCart,
  FiUsers,
  FiDollarSign,
  FiBarChart2,
  FiTarget,
  FiRadio,
  FiMenu,
  FiX,
  FiLogOut,
  FiSettings,
  FiTruck,
} from 'react-icons/fi';

const menuItems = [
  { path: '/', icon: FiHome, label: 'Dashboard' },
  { path: '/products', icon: FiPackage, label: 'Produtos' },
  { path: '/services', icon: FiTruck, label: 'Serviços' },
  { path: '/orders', icon: FiShoppingCart, label: 'Pedidos' },
  { path: '/customers', icon: FiUsers, label: 'Clientes' },
  { path: '/finance', icon: FiDollarSign, label: 'Financeiro' },
  { path: '/analytics', icon: FiBarChart2, label: 'Analytics' },
  { path: '/goals', icon: FiTarget, label: 'Metas' },
  { path: '/campaigns', icon: FiRadio, label: 'Campanhas' },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } bg-white border-r border-gray-200 w-64 flex flex-col`}
      >
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Logo */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🍿</span>
              <span className="text-xl font-bold text-primary-600">Pipoca Gourmet</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Fechar menu"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Menu - com scroll */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-primary-600 font-semibold">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <FiSettings className="w-4 h-4" />
                <span>Config</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <FiLogOut className="w-4 h-4" />
                <span>Sair</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Menu toggle button - sempre visível */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="fixed top-4 left-4 z-30 p-3 bg-primary-600 text-white rounded-lg shadow-lg hover:bg-primary-700 transition-all hover:scale-105"
          title="Abrir menu"
        >
          <FiMenu className="w-6 h-6" />
        </button>
      )}

      {/* Overlay para mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
