'use client';

import { ReactNode } from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  variant?: 'default' | 'gold';
}

export default function StatsCard({ title, value, icon, trend, trendValue, variant = 'default' }: StatsCardProps) {
  const trendColors = {
    up: 'text-success',
    down: 'text-danger',
    neutral: 'text-text-secondary',
  };

  const trendArrows = {
    up: '↑',
    down: '↓',
    neutral: '→',
  };

  return (
    <div className={`rounded-2xl border p-6 card-hover ${
      variant === 'gold'
        ? 'bg-gradient-to-br from-primary/[0.07] to-primary/[0.02] border-border-gold'
        : 'bg-surface border-border'
    }`}>
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest">{title}</p>
          <p className="text-3xl font-bold text-text font-display tracking-tight">{value}</p>
          {trend && trendValue && (
            <p className={`text-xs font-medium ${trendColors[trend]}`}>
              {trendArrows[trend]} {trendValue}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-2xl ${
          variant === 'gold' ? 'bg-primary/10 text-primary' : 'bg-white/[0.04] text-text-secondary'
        }`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
