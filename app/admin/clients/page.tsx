'use client';

import { mockClients, mockProjects, mockPlans } from '@/lib/mockData';
import { admin } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { User, Mail, FolderKanban, CreditCard } from 'lucide-react';

export default function AdminClientsPage() {
  const getProjectCount = (clientId: string) => {
    return mockProjects.filter((p) => p.clientId === clientId).length;
  };

  const getProjectNames = (clientId: string) => {
    const projects = mockProjects.filter((p) => p.clientId === clientId);
    return projects.map((p) => p.name).join(', ') || 'Sin proyectos';
  };

  const getPlanName = (planId: string) => mockPlans.find((p) => p.id === planId)?.name ?? planId;

  return (
    <div>
      <h1 className="text-3xl font-bold text-text mb-8 tracking-tight font-display">
        {admin.clientsTitle}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockClients.map((client) => (
          <Card key={client.id}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                  <User size={20} strokeWidth={1.5} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text font-display mb-1">
                    {client.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-text-secondary text-sm">
                    <Mail size={14} strokeWidth={1.5} />
                    {client.email}
                  </div>
                </div>
              </div>
              <Badge variant="gold">{getPlanName(client.plan)}</Badge>
            </div>

            <div className="space-y-3 pt-4 border-t border-border">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <FolderKanban size={16} strokeWidth={1.5} className="text-primary-subtle" />
                  <p className="text-sm text-text-secondary">Proyectos asociados</p>
                </div>
                <p className="text-sm font-medium text-text ml-6">
                  {getProjectCount(client.id)} proyecto(s)
                </p>
                <p className="text-xs text-text-secondary mt-1 ml-6">
                  {getProjectNames(client.id)}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <CreditCard size={16} strokeWidth={1.5} className="text-primary-subtle" />
                  <p className="text-sm text-text-secondary">Plan actual</p>
                </div>
                <div className="ml-6">
                  <Badge variant="gold">{getPlanName(client.plan)}</Badge>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
