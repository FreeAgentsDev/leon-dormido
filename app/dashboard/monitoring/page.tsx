'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { mockProjects, mockClients } from '@/lib/mockData';
import { clientMonitoring } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import MetricsChart from '@/components/ui/MetricsChart';
import ProgressBar from '@/components/ui/ProgressBar';
import Select from '@/components/ui/Select';
import Table from '@/components/ui/Table';
import { Activity, Shield, AlertTriangle, CheckCircle2 } from 'lucide-react';

const incidentTypeVariant: Record<string, 'danger' | 'warning' | 'info' | 'default'> = {
  caida: 'danger',
  lentitud: 'warning',
  error: 'danger',
  mantenimiento: 'info',
};

const incidentTypeLabel: Record<string, string> = {
  caida: clientMonitoring.incidentTypeCaida,
  lentitud: clientMonitoring.incidentTypeLentitud,
  error: clientMonitoring.incidentTypeError,
  mantenimiento: clientMonitoring.incidentTypeMantenimiento,
};

export default function MonitoringPage() {
  const { user } = useAuth();
  const client = mockClients.find((c) => c.email === user?.email) ?? mockClients[0];
  const clientProjects = mockProjects.filter((p) => client.projects.includes(p.id));

  const [selectedProjectId, setSelectedProjectId] = useState(clientProjects[0]?.id ?? '');
  const project = mockProjects.find((p) => p.id === selectedProjectId) ?? clientProjects[0];

  if (!project) return null;

  const avgCpu = Math.round(project.metrics.cpuHistory.reduce((s, d) => s + d.value, 0) / project.metrics.cpuHistory.length);
  const avgRam = Math.round(project.metrics.ramHistory.reduce((s, d) => s + d.value, 0) / project.metrics.ramHistory.length);

  const incidentRows = project.incidents.map((inc) => ({
    date: inc.date,
    type: <Badge variant={incidentTypeVariant[inc.type]}>{incidentTypeLabel[inc.type] ?? inc.type}</Badge>,
    description: inc.description,
    status: inc.resolved ? (
      <Badge variant="success" icon={<CheckCircle2 size={12} />}>{clientMonitoring.incidentResolved}</Badge>
    ) : (
      <Badge variant="danger" icon={<AlertTriangle size={12} />}>{clientMonitoring.incidentActive}</Badge>
    ),
  }));

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text font-display">{clientMonitoring.pageTitle}</h1>
          <p className="text-text-secondary mt-1">{clientMonitoring.pageSubtitle}</p>
        </div>
        {clientProjects.length > 1 && (
          <div className="w-56">
            <Select
              options={clientProjects.map((p) => ({ value: p.id, label: p.name }))}
              value={selectedProjectId}
              onChange={setSelectedProjectId}
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-stagger">
        <Card>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-success/10 text-success"><Shield size={20} strokeWidth={1.5} /></div>
            <span className="text-sm font-medium text-text-muted">{clientMonitoring.uptimeTitle}</span>
          </div>
          <p className="text-3xl font-bold text-text font-display">{project.uptimePercentage}%</p>
        </Card>
        <Card>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary"><Activity size={20} strokeWidth={1.5} /></div>
            <span className="text-sm font-medium text-text-muted">{clientMonitoring.cpuTitle}</span>
          </div>
          <p className="text-3xl font-bold text-text font-display">{project.metrics.cpu}%</p>
          <p className="text-xs text-text-secondary mt-1">{clientMonitoring.average}: {avgCpu}%</p>
        </Card>
        <Card>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-info/10 text-info"><Activity size={20} strokeWidth={1.5} /></div>
            <span className="text-sm font-medium text-text-muted">{clientMonitoring.ramTitle}</span>
          </div>
          <p className="text-3xl font-bold text-text font-display">{project.metrics.ram}%</p>
          <p className="text-xs text-text-secondary mt-1">{clientMonitoring.average}: {avgRam}%</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card><MetricsChart data={project.metrics.cpuHistory} color="#D4AF37" label={`${clientMonitoring.cpuTitle} (${clientMonitoring.last24h})`} height={220} /></Card>
        <Card><MetricsChart data={project.metrics.ramHistory} color="#3B82F6" label={`${clientMonitoring.ramTitle} (${clientMonitoring.last24h})`} height={220} /></Card>
      </div>

      <Card><MetricsChart data={project.metrics.networkHistory} color="#22C55E" label={`${clientMonitoring.networkTitle} (${clientMonitoring.last24h})`} unit=" MB/s" height={220} /></Card>

      <Card>
        <h3 className="text-sm font-medium text-text-muted mb-4">Almacenamiento</h3>
        <ProgressBar value={(project.metrics.storage / project.metrics.storageTotal) * 100} color={project.metrics.storage / project.metrics.storageTotal > 0.8 ? 'danger' : 'primary'} size="lg" showValue />
        <p className="text-xs text-text-secondary mt-2">{project.metrics.storage} GB / {project.metrics.storageTotal} GB</p>
      </Card>

      <Card>
        <h3 className="text-sm font-medium text-text-muted mb-4">{clientMonitoring.incidentsTitle}</h3>
        {project.incidents.length > 0 ? (
          <Table
            columns={[
              { key: 'date', header: clientMonitoring.incidentDate },
              { key: 'type', header: clientMonitoring.incidentType },
              { key: 'description', header: clientMonitoring.incidentDescription },
              { key: 'status', header: clientMonitoring.incidentStatus },
            ]}
            data={incidentRows}
          />
        ) : (
          <div className="flex items-center gap-3 py-6 justify-center text-text-secondary">
            <CheckCircle2 size={18} />
            <span className="text-sm">{clientMonitoring.noIncidents}</span>
          </div>
        )}
      </Card>
    </div>
  );
}
