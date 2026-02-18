'use client';

import { useAuth } from '@/contexts/AuthContext';
import { mockProjects, mockPlans, mockClients, mockInvoices } from '@/lib/mockData';
import { clientPlan } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import Table from '@/components/ui/Table';
import { Sparkles, Check, Crown } from 'lucide-react';

const invoiceStatusVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  pagada: 'success',
  pendiente: 'warning',
  vencida: 'danger',
};

const invoiceStatusLabel: Record<string, string> = {
  pagada: clientPlan.invoicePaid,
  pendiente: clientPlan.invoicePending,
  vencida: clientPlan.invoiceOverdue,
};

function getUsagePercentage(usage: string): number {
  const map: Record<string, number> = { bajo: 30, medio: 65, alto: 90 };
  return map[usage] ?? 50;
}

function getUsageColor(usage: string): 'success' | 'warning' | 'danger' {
  const map: Record<string, 'success' | 'warning' | 'danger'> = { bajo: 'success', medio: 'warning', alto: 'danger' };
  return map[usage] ?? 'primary';
}

export default function PlanPage() {
  const { user } = useAuth();
  const client = mockClients.find((c) => c.email === user?.email) ?? mockClients[0];
  const clientProjects = mockProjects.filter((p) => client.projects.includes(p.id));
  const mainProject = clientProjects[0];
  const currentPlan = mockPlans.find((p) => p.id === client.plan);

  const usagePercent = mainProject ? getUsagePercentage(mainProject.usage) : 0;
  const usageColorVal = mainProject ? getUsageColor(mainProject.usage) : 'success';

  const clientInvoices = mockInvoices
    .filter((inv) => inv.clientId === client.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const invoiceRows = clientInvoices.map((inv) => ({
    date: inv.date,
    concept: inv.concept,
    amount: `$${inv.amount.toLocaleString()} MXN`,
    status: <Badge variant={invoiceStatusVariant[inv.status]}>{invoiceStatusLabel[inv.status]}</Badge>,
  }));

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text font-display">{clientPlan.pageTitle}</h1>
      </div>

      {/* Current Plan */}
      <Card>
        <div className="space-y-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="subtitle-style text-xs mb-2">{clientPlan.currentPlanTitle}</p>
              <h2 className="text-xl font-bold text-text font-display">{currentPlan?.name}</h2>
              <p className="text-primary font-semibold mt-1">{currentPlan?.price}</p>
            </div>
            <Badge variant="gold" icon={<Crown size={12} />}>{currentPlan?.capacity}</Badge>
          </div>

          {/* Usage */}
          <div>
            <p className="text-sm font-medium text-text-muted mb-3">{clientPlan.usageLabel}</p>
            <ProgressBar value={usagePercent} color={usageColorVal} size="lg" showValue />
          </div>

          {/* Usage Breakdown */}
          {mainProject && (
            <div>
              <p className="text-sm font-medium text-text-muted mb-3">{clientPlan.usageBreakdown}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ProgressBar value={mainProject.metrics.cpu} color={mainProject.metrics.cpu > 80 ? 'danger' : 'primary'} label={clientPlan.cpuLabel} showValue />
                <ProgressBar value={mainProject.metrics.ram} color={mainProject.metrics.ram > 80 ? 'danger' : 'info'} label={clientPlan.ramLabel} showValue />
                <ProgressBar value={(mainProject.metrics.storage / mainProject.metrics.storageTotal) * 100} color="primary" label={`${clientPlan.storageLabel} (${mainProject.metrics.storage}/${mainProject.metrics.storageTotal} GB)`} showValue />
              </div>
            </div>
          )}

          {/* Growth Tip */}
          {usagePercent >= 65 && (
            <div className="bg-primary/10 border border-border-gold rounded-xl p-4 flex items-start gap-3">
              <Sparkles size={20} className="text-primary shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-semibold text-primary">{clientPlan.growthTipTitle}</p>
                <p className="text-sm text-text-secondary mt-1">{clientPlan.growthTipDescription}</p>
              </div>
            </div>
          )}

          {/* Features */}
          <div className="border-t border-border pt-4">
            <p className="text-sm font-medium text-text-muted mb-3">{clientPlan.featuresTitle}</p>
            <ul className="space-y-2">
              {currentPlan?.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-text-muted">
                  <Check size={16} className="text-success shrink-0" strokeWidth={2} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Plan Comparison */}
      <Card>
        <h2 className="text-lg font-semibold text-text mb-4">{clientPlan.comparePlans}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockPlans.map((plan) => {
            const isCurrent = plan.id === client.plan;
            return (
              <div
                key={plan.id}
                className={`rounded-xl border p-5 space-y-3 ${
                  isCurrent ? 'border-primary/40 ring-2 ring-primary/20 bg-primary/5' : 'border-border bg-surface'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-text">{plan.name}</h3>
                  {isCurrent && <Badge variant="gold">{clientPlan.currentPlanBadge}</Badge>}
                </div>
                <p className="text-lg font-bold text-primary">{plan.price}</p>
                <ul className="space-y-1.5">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-text-secondary">
                      <Check size={12} className="text-success shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Invoices */}
      <Card>
        <h2 className="text-lg font-semibold text-text mb-4">{clientPlan.billingTitle}</h2>
        <Table
          columns={[
            { key: 'date', header: clientPlan.invoiceDate },
            { key: 'concept', header: clientPlan.invoiceConcept },
            { key: 'amount', header: clientPlan.invoiceAmount },
            { key: 'status', header: clientPlan.invoiceStatus },
          ]}
          data={invoiceRows}
        />
      </Card>
    </div>
  );
}
