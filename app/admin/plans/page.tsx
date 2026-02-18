'use client';

import { mockPlansClientes, mockPlansFreeagents } from '@/lib/mockData';
import { admin } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Check, Crown, Zap } from 'lucide-react';

export default function AdminPlansPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <h1 className="text-2xl font-bold text-text font-display">{admin.plansTitle}</h1>

      <div>
        <h2 className="subtitle-style text-xs mb-4">Planes para Empresas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockPlansClientes.map((plan) => {
            const isFeatured = plan.id === 'leon_corporativo';
            return (
              <Card key={plan.id} className={isFeatured ? 'ring-2 ring-primary/30 relative' : ''}>
                {isFeatured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="gold" icon={<Crown size={12} />}>Recomendado</Badge>
                  </div>
                )}
                <div className="space-y-4 pt-2">
                  <div>
                    <h3 className="text-lg font-bold text-text font-display">{plan.name}</h3>
                    <p className="text-xl font-bold text-primary mt-1">{plan.price}</p>
                  </div>
                  <Badge variant="default">{plan.capacity}</Badge>
                  <ul className="space-y-2">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                        <Check size={14} className="text-success shrink-0 mt-0.5" strokeWidth={2} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="subtitle-style text-xs mb-4">Planes para Freeagents</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockPlansFreeagents.map((plan) => {
            const isFeatured = plan.id === 'leon_elite';
            return (
              <Card key={plan.id} className={isFeatured ? 'ring-2 ring-primary/30 relative' : ''}>
                {isFeatured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="gold" icon={<Zap size={12} />}>Premium</Badge>
                  </div>
                )}
                <div className="space-y-4 pt-2">
                  <div>
                    <h3 className="text-lg font-bold text-text font-display">{plan.name}</h3>
                    <p className="text-xl font-bold text-primary mt-1">{plan.price}</p>
                  </div>
                  <Badge variant="default">{plan.capacity}</Badge>
                  <ul className="space-y-2">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                        <Check size={14} className="text-success shrink-0 mt-0.5" strokeWidth={2} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
