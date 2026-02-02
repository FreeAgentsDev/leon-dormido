'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  email: string;
  type: 'client' | 'admin';
  name?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Verificar si hay un usuario guardado en localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    // Simulación de login
    let userData: User | null = null;

    if (email.includes('@freeagents.co')) {
      userData = {
        email,
        type: 'admin',
        name: 'Administrador FreeAgents',
      };
    } else if (email === 'cliente@empresa.com') {
      userData = {
        email,
        type: 'client',
        name: 'BC Noticias',
      };
    } else {
      // Usuario cliente genérico
      userData = {
        email,
        type: 'client',
        name: email.split('@')[0],
      };
    }

    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));

    // Redirigir según el tipo de usuario
    if (userData.type === 'admin') {
      router.push('/admin/projects');
    } else {
      router.push('/dashboard');
    }

    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    router.push('/login');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
