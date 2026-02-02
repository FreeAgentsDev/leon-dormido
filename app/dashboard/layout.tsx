'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { ClientSidebar } from '@/components/layouts/ClientSidebar';
import { ClientHeader } from '@/components/layouts/ClientHeader';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated || user?.type !== 'client') {
      router.push('/login');
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || user?.type !== 'client') {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-background">
      <ClientSidebar />
      <div className="flex-1 flex flex-col">
        <ClientHeader />
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
