'use client';

import { useAuth } from '@/contexts/AuthContext';
import { mockProjects, mockPlans, mockClients } from '@/lib/mockData';
import { navClient, statusLabels } from '@/lib/copy';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Circle, LogOut } from 'lucide-react';

const statusVariant: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
  en_marcha: 'success',
  revisando: 'warning',
  reiniciando: 'info',
  detenido: 'danger',
  actualizando: 'info',
};

export function ClientHeader() {
  const { user, logout } = useAuth();

  const client = mockClients.find((c) => c.email === user?.email);
  const clientProjects = client
    ? mockProjects.filter((p) => client.projects.includes(p.id))
    : [mockProjects[0]];

  const activeProjects = clientProjects.filter((p) => p.status === 'en_marcha').length;
  const planName = client
    ? mockPlans.find((p) => p.id === client.plan)?.name ?? client.plan
    : '';

  return (
    <header className="bg-surface border-b border-border px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div>
            <h2 className="text-xl font-semibold text-text font-display">
              {client?.name ?? user?.name}
            </h2>
            <p className="text-sm text-text-secondary mt-1">
              {clientProjects.length} proyecto{clientProjects.length !== 1 ? 's' : ''} · {activeProjects} activo{activeProjects !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {clientProjects.length === 1 && (
              <Badge
                variant={statusVariant[clientProjects[0].status] ?? 'default'}
                icon={<Circle size={8} fill="currentColor" />}
              >
                {statusLabels[clientProjects[0].status]}
              </Badge>
            )}
            <Badge variant="gold">{planName}</Badge>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-text-secondary">{user?.name}</span>
          <Button variant="ghost" onClick={logout} size="sm">
            <LogOut size={16} strokeWidth={1.5} className="mr-2" />
            {navClient.logout}
          </Button>
        </div>
      </div>
    </header>
  );
}
