'use client';

import { mockProjects, mockClients, mockSupportRequests, mockActivityLog } from '@/lib/mockData';
import { adminDashboard } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import StatsCard from '@/components/ui/StatsCard';
import ActivityFeedItem from '@/components/ui/ActivityFeedItem';
import { FolderKanban, CheckCircle2, Users, MessageSquare, AlertTriangle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const totalProjects = mockProjects.length;
  const activeProjects = mockProjects.filter((p) => p.status === 'en_marcha').length;
  const totalClients = mockClients.length;
  const openRequests = mockSupportRequests.filter(
    (r) => r.status !== 'resuelta' && r.status !== 'cerrada'
  ).length;

  const recentActivity = mockActivityLog.slice(0, 10);

  const alertProjects = mockProjects.filter((p) => p.status !== 'en_marcha' && p.status !== 'actualizando');
  const highPriorityRequests = mockSupportRequests.filter(
    (r) => r.priority === 'alta' && r.status !== 'resuelta' && r.status !== 'cerrada'
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text font-display">{adminDashboard.pageTitle}</h1>
        <p className="text-text-secondary mt-1">{adminDashboard.pageSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-stagger">
        <StatsCard title={adminDashboard.totalProjects} value={totalProjects} icon={<FolderKanban size={22} strokeWidth={1.5} />} />
        <StatsCard title={adminDashboard.activeProjects} value={activeProjects} icon={<CheckCircle2 size={22} strokeWidth={1.5} />} variant="gold" />
        <StatsCard title={adminDashboard.totalClients} value={totalClients} icon={<Users size={22} strokeWidth={1.5} />} />
        <StatsCard title={adminDashboard.openRequests} value={openRequests} icon={<MessageSquare size={22} strokeWidth={1.5} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text">{adminDashboard.recentActivity}</h2>
            </div>
            <div className="divide-y divide-border/50">
              {recentActivity.map((a) => (
                <ActivityFeedItem key={a.id} action={a.action} type={a.type} timestamp={a.createdAt} />
              ))}
            </div>
          </Card>
        </div>

        {/* Alerts + Quick Actions */}
        <div className="space-y-6">
          <Card>
            <h3 className="text-sm font-medium text-text-muted mb-3">{adminDashboard.alerts}</h3>
            {alertProjects.length === 0 && highPriorityRequests.length === 0 ? (
              <div className="flex items-center gap-2 text-text-secondary py-2">
                <CheckCircle2 size={16} className="text-success" />
                <span className="text-sm">{adminDashboard.noAlerts}</span>
              </div>
            ) : (
              <div className="space-y-2">
                {alertProjects.map((p) => (
                  <div key={p.id} className="flex items-center gap-2 py-2 px-3 rounded-lg bg-danger/5 border border-danger/10">
                    <AlertTriangle size={14} className="text-danger shrink-0" />
                    <span className="text-sm text-text-muted">
                      <strong>{p.name}</strong> {adminDashboard.alertProjectDown}
                    </span>
                  </div>
                ))}
                {highPriorityRequests.map((r) => (
                  <div key={r.id} className="flex items-center gap-2 py-2 px-3 rounded-lg bg-warning/5 border border-warning/10">
                    <AlertTriangle size={14} className="text-warning shrink-0" />
                    <span className="text-sm text-text-muted">
                      <strong>{r.id}</strong>: {adminDashboard.alertHighPriority}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card>
            <h3 className="text-sm font-medium text-text-muted mb-3">{adminDashboard.quickActions}</h3>
            <div className="space-y-2">
              <Link href="/admin/projects" className="block">
                <Button variant="secondary" size="sm" className="w-full justify-start">
                  <FolderKanban size={16} className="mr-2" />
                  {adminDashboard.viewAllProjects}
                  <ArrowRight size={14} className="ml-auto" />
                </Button>
              </Link>
              <Link href="/admin/requests" className="block">
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <MessageSquare size={16} className="mr-2" />
                  {adminDashboard.viewAllRequests}
                  <ArrowRight size={14} className="ml-auto" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
