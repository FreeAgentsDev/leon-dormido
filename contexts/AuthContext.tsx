'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

export interface User {
  email: string;
  type: 'client' | 'admin';
  name?: string;
  clientId?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('user');
      if (savedUser) return JSON.parse(savedUser);
    }
    return null;
  });
  const router = useRouter();

  const login = (email: string, _password: string): boolean => {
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
        clientId: '1',
      };
    } else if (email === 'admin@clinivet.com.mx') {
      userData = {
        email,
        type: 'client',
        name: 'Clinivet Salud',
        clientId: '3',
      };
    } else if (email === 'tech@grupoandina.com') {
      userData = {
        email,
        type: 'client',
        name: 'Grupo Andina',
        clientId: '5',
      };
    } else {
      userData = {
        email,
        type: 'client',
        name: email.split('@')[0],
        clientId: '1',
      };
    }

    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));

    if (userData.type === 'admin') {
      router.push('/admin');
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
