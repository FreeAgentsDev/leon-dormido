'use client';

import { Rocket, RotateCw, Settings, MessageSquare, CreditCard, AlertTriangle } from 'lucide-react';

type ActivityType = 'deploy' | 'restart' | 'config' | 'support' | 'billing' | 'incident';

interface ActivityFeedItemProps {
  action: string;
  type: ActivityType;
  timestamp: string;
}

const typeConfig: Record<ActivityType, { icon: typeof Rocket; color: string }> = {
  deploy: { icon: Rocket, color: 'text-info bg-info/10' },
  restart: { icon: RotateCw, color: 'text-warning bg-warning/10' },
  config: { icon: Settings, color: 'text-text-secondary bg-white/5' },
  support: { icon: MessageSquare, color: 'text-primary bg-primary/10' },
  billing: { icon: CreditCard, color: 'text-success bg-success/10' },
  incident: { icon: AlertTriangle, color: 'text-danger bg-danger/10' },
};

function formatRelativeTime(timestamp: string): string {
  const now = new Date('2026-02-14T14:00:00');
  const date = new Date(timestamp);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `Hace ${diffMins}m`;
  if (diffHours < 24) return `Hace ${diffHours}h`;
  if (diffDays < 7) return `Hace ${diffDays}d`;
  return date.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });
}

export default function ActivityFeedItem({ action, type, timestamp }: ActivityFeedItemProps) {
  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <div className="flex items-start gap-3 py-3">
      <div className={`p-2 rounded-lg shrink-0 ${config.color}`}>
        <Icon size={14} strokeWidth={1.5} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-muted leading-snug">{action}</p>
        <p className="text-xs text-text-secondary mt-0.5">{formatRelativeTime(timestamp)}</p>
      </div>
    </div>
  );
}
