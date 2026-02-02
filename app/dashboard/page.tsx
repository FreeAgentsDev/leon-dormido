'use client';

import { mockProjects } from '@/lib/mockData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Circle, Globe, Clock, Activity } from 'lucide-react';
import { clientHome } from '@/lib/copy';

export default function DashboardPage() {
  const project = mockProjects[0];

  const getUsageColor = (usage: string) => {
    switch (usage) {
      case 'bajo':
        return 'bg-success';
      case 'medio':
        return 'bg-warning';
      case 'alto':
        return 'bg-danger';
      default:
        return 'bg-text-secondary';
    }
  };

  const getUsageLabel = (usage: string) => {
    switch (usage) {
      case 'bajo':
        return clientHome.healthCard.labelLow;
      case 'medio':
        return clientHome.healthCard.labelMedium;
      case 'alto':
        return clientHome.healthCard.labelHigh;
      default:
        return usage;
    }
  };

  const getUsagePercentage = (usage: string) => {
    switch (usage) {
      case 'bajo':
        return 30;
      case 'medio':
        return 65;
      case 'alto':
        return 90;
      default:
        return 0;
    }
  };

  const isOnline = project.status === 'online';
  const statusLabel = isOnline ? clientHome.statusCard.online : clientHome.statusCard.offline;
  const statusDescription = isOnline
    ? clientHome.statusCard.descriptionOnline
    : clientHome.statusCard.descriptionOffline;

  return (
    <div>
      <h1 className="text-3xl font-bold text-text mb-2 tracking-tight font-display">
        {clientHome.pageTitle}
      </h1>
      <p className="text-text-secondary mb-8">{clientHome.pageSubtitle}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Activity size={20} strokeWidth={1.5} className="text-primary-subtle" />
            <h3 className="text-lg font-semibold text-text font-display">
              {clientHome.statusCard.title}
            </h3>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <Badge
              variant={isOnline ? 'success' : 'warning'}
              icon={<Circle size={8} fill="currentColor" />}
            >
              {statusLabel}
            </Badge>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">{statusDescription}</p>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Globe size={20} strokeWidth={1.5} className="text-primary-subtle" />
            <h3 className="text-lg font-semibold text-text font-display">
              {clientHome.domainCard.title}
            </h3>
          </div>
          <p className="text-2xl font-mono text-text mb-2">{project.domain}</p>
          <p className="text-sm text-text-secondary leading-relaxed">
            {clientHome.domainCard.description}
          </p>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Clock size={20} strokeWidth={1.5} className="text-primary-subtle" />
            <h3 className="text-lg font-semibold text-text font-display">
              {clientHome.lastUpdateCard.title}
            </h3>
          </div>
          <p className="text-xl text-text mb-2 font-medium">{project.lastDeployment}</p>
          <p className="text-sm text-text-secondary leading-relaxed">
            {clientHome.lastUpdateCard.description}
          </p>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Activity size={20} strokeWidth={1.5} className="text-primary-subtle" />
            <h3 className="text-lg font-semibold text-text font-display">
              {clientHome.healthCard.title}
            </h3>
          </div>
          <div className="mb-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary">{getUsageLabel(project.usage)}</span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-3">
              <div
                className={`h-3 rounded-full ${getUsageColor(project.usage)} transition-all duration-300`}
                style={{ width: `${getUsagePercentage(project.usage)}%` }}
              />
            </div>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">
            {clientHome.healthCard.descriptionInLimit}
          </p>
        </Card>
      </div>
    </div>
  );
}
