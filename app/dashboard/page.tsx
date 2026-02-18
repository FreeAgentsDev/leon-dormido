'use client';

import { useAuth } from '@/contexts/AuthContext';
import { mockProjects, mockClients, mockSupportRequests, mockPlans, mockActivityLog } from '@/lib/mockData';
import { clientHome, statusLabels } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import StatsCard from '@/components/ui/StatsCard';
import ProgressBar from '@/components/ui/ProgressBar';
import ActivityFeedItem from '@/components/ui/ActivityFeedItem';
import { FolderKanban, CheckCircle2, MessageSquare, CreditCard, Circle, Globe, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const statusVariant: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
  en_marcha: 'success',
  revisando: 'warning',
  reiniciando: 'info',
  detenido: 'danger',
  actualizando: 'info',
};

const usageColor: Record<string, 'success' | 'warning' | 'danger'> = {
  bajo: 'success',
  medio: 'warning',
  alto: 'danger',
};

export default function DashboardPage() {
  const { user } = useAuth();

  const client = mockClients.find((c) => c.email === user?.email) ?? mockClients[0];
  const clientProjects = mockProjects.filter((p) => client.projects.includes(p.id));
  const activeProjects = clientProjects.filter((p) => p.status === 'en_marcha').length;
  const openRequests = mockSupportRequests.filter(
    (r) => r.clientId === client.id && r.status !== 'resuelta' && r.status !== 'cerrada'
  ).length;
  const planName = mockPlans.find((p) => p.id === client.plan)?.name ?? client.plan;

  const clientActivity = mockActivityLog
    .filter((a) => a.clientId === client.id || (a.projectId && client.projects.includes(a.projectId)))
    .slice(0, 5);

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text font-display">{clientHome.pageTitle}</h1>
        <p className="text-text-secondary mt-1">{clientHome.pageSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-stagger">
        <StatsCard title={clientHome.statsProjects} value={clientProjects.length} icon={<FolderKanban size={22} strokeWidth={1.5} />} />
        <StatsCard title={clientHome.statsActive} value={activeProjects} icon={<CheckCircle2 size={22} strokeWidth={1.5} />} variant="gold" />
        <StatsCard title={clientHome.statsRequests} value={openRequests} icon={<MessageSquare size={22} strokeWidth={1.5} />} />
        <StatsCard title={clientHome.statsPlan} value={planName} icon={<CreditCard size={22} strokeWidth={1.5} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-text font-display">{clientHome.projectsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-stagger">
            {clientProjects.map((project) => (
              <Card key={project.id} hover>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-text">{project.name}</h3>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Globe size={12} className="text-text-secondary" />
                        <span className="text-xs text-text-secondary font-mono">{project.domain}</span>
                      </div>
                    </div>
                    <Badge variant={statusVariant[project.status]} icon={<Circle size={8} fill="currentColor" />}>
                      {statusLabels[project.status]}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <ProgressBar value={project.metrics.cpu} color={usageColor[project.usage]} size="sm" label="CPU" showValue />
                    <ProgressBar value={project.metrics.ram} color={usageColor[project.usage]} size="sm" label="RAM" showValue />
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border/50">
                    <span className="text-xs text-text-secondary">Uptime: {project.uptimePercentage}%</span>
                    <Link href={`/dashboard/project/${project.id}`}>
                      <Button variant="ghost" size="sm">
                        {clientHome.viewDetail}
                        <ArrowRight size={14} className="ml-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="text-sm font-medium text-text-muted mb-3">{clientHome.recentActivity}</h3>
            <div className="divide-y divide-border/50">
              {clientActivity.length > 0 ? (
                clientActivity.map((a) => (
                  <ActivityFeedItem key={a.id} action={a.action} type={a.type} timestamp={a.createdAt} />
                ))
              ) : (
                <p className="text-sm text-text-secondary py-4">Sin actividad reciente.</p>
              )}
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-medium text-text-muted mb-3">{clientHome.quickActions}</h3>
            <div className="space-y-2">
              <Link href="/dashboard/support" className="block">
                <Button variant="secondary" size="sm" className="w-full justify-start">
                  <MessageSquare size={16} className="mr-2" />
                  {clientHome.talkToTeam}
                </Button>
              </Link>
              <Link href="/dashboard/plan" className="block">
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <CreditCard size={16} className="mr-2" />
                  {clientHome.viewPlan}
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
