import { create } from 'zustand';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  
  initialize: () => {
    const savedAuth = localStorage.getItem('auth-storage');
    if (savedAuth) {
      try {
        const { user, token } = JSON.parse(savedAuth);
        set({ user, token });
      } catch (error) {
        console.error('Error loading auth:', error);
        localStorage.removeItem('auth-storage');
      }
    }
  },
  
  setAuth: (user, token) => {
    set({ user, token });
    localStorage.setItem('auth-storage', JSON.stringify({ user, token }));
  },
  
  logout: () => {
    set({ user: null, token: null });
    localStorage.removeItem('auth-storage');
  },
}));

// Inicializar na criação
useAuthStore.getState().initialize();
