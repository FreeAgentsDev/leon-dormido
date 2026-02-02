'use client';

import { useAuth } from '@/contexts/AuthContext';
import { mockProjects, mockPlans } from '@/lib/mockData';
import { navClient, clientHome } from '@/lib/copy';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Circle, LogOut } from 'lucide-react';

export function ClientHeader() {
  const { user, logout } = useAuth();
  const project = mockProjects[0];
  const planName = mockPlans.find((p) => p.id === project.plan)?.name ?? project.plan;

  return (
    <header className="bg-surface border-b border-border px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div>
            <h2 className="text-xl font-semibold text-text font-display">
              {project.name}
            </h2>
            <p className="text-sm text-text-secondary mt-1">{project.domain}</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge
              variant={project.status === 'online' ? 'success' : 'warning'}
              icon={<Circle size={8} fill="currentColor" />}
            >
              {project.status === 'online' ? clientHome.statusCard.online : clientHome.statusCard.offline}
            </Badge>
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
