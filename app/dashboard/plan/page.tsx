'use client';

import { mockProjects, mockPlans } from '@/lib/mockData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { TrendingUp, Sparkles } from 'lucide-react';
import { clientPlan } from '@/lib/copy';

export default function PlanPage() {
  const project = mockProjects[0];
  const currentPlan = mockPlans.find((p) => p.id === project.plan);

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

  return (
    <div>
      <h1 className="text-3xl font-bold text-text mb-8 tracking-tight font-display">
        {clientPlan.pageTitle}
      </h1>

      <div className="space-y-6">
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp size={20} strokeWidth={1.5} className="text-primary-subtle" />
            <h2 className="text-2xl font-semibold text-text font-display">
              {clientPlan.currentPlanTitle}
            </h2>
          </div>
          {currentPlan && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-text font-display">
                    {currentPlan.name}
                  </h3>
                  <p className="text-primary-subtle mt-1 font-medium">{currentPlan.price}</p>
                </div>
                <Badge variant="gold">{currentPlan.capacity}</Badge>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-text-secondary">{clientPlan.usageLabel}</span>
                  <span className="text-sm font-medium text-text">
                    {getUsagePercentage(project.usage)}%
                  </span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-4">
                  <div
                    className={`h-4 rounded-full ${getUsageColor(project.usage)} transition-all duration-300`}
                    style={{ width: `${getUsagePercentage(project.usage)}%` }}
                  />
                </div>
              </div>

              <div className="bg-primary/10 border border-border-gold rounded-xl p-4">
                <div className="flex items-start gap-2">
                  <Sparkles size={18} strokeWidth={1.5} className="text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-primary-subtle mb-1">
                      {clientPlan.growthTipTitle}
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {clientPlan.growthTipDescription}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-border">
            <h3 className="text-lg font-semibold text-text font-display mb-4">
              {clientPlan.featuresTitle}
            </h3>
            <ul className="space-y-2">
              {currentPlan?.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span className="text-text-secondary">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
