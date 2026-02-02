'use client';

import { mockPlans } from '@/lib/mockData';
import { admin } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Check } from 'lucide-react';

export default function AdminPlansPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-text mb-8 tracking-tight font-display">
        {admin.plansTitle}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockPlans.map((plan) => (
          <Card key={plan.id} className={plan.id === 'leon_corporativo' ? 'ring-2 ring-primary/30' : ''}>
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-semibold text-text font-display">
                  {plan.name}
                </h3>
              </div>
              <p className="text-3xl font-bold text-primary mb-2">
                {plan.price}
              </p>
              <Badge variant="gold">{plan.capacity}</Badge>
            </div>

            <div className="pt-6 border-t border-border">
              <h4 className="text-sm font-semibold text-primary-subtle mb-3 subtitle-style">
                Qué incluye
              </h4>
              <ul className="space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check
                      size={16}
                      strokeWidth={1.5}
                      className="text-success mt-0.5 flex-shrink-0"
                    />
                    <span className="text-sm text-text-secondary leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
