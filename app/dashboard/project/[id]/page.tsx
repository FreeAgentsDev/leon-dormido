'use client';

import { useState, use } from 'react';
import { mockProjects, mockPlans, mockTeamMembers } from '@/lib/mockData';
import { clientProject, statusLabels } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import Tabs from '@/components/ui/Tabs';
import ProgressBar from '@/components/ui/ProgressBar';
import MetricsChart from '@/components/ui/MetricsChart';
import Table from '@/components/ui/Table';
import { useToast } from '@/components/ui/Toast';
import {
  Circle, Globe, Clock, Shield, Users, Eye, BarChart3, Rocket, Settings,
  RotateCw, Square, Play, CheckCircle2, XCircle, Loader2
} from 'lucide-react';

const statusVariant: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
  en_marcha: 'success',
  revisando: 'warning',
  reiniciando: 'info',
  detenido: 'danger',
  actualizando: 'info',
};

const deployStatusVariant: Record<string, 'success' | 'danger' | 'info'> = {
  exitoso: 'success',
  fallido: 'danger',
  en_progreso: 'info',
};

const deployStatusIcon: Record<string, typeof CheckCircle2> = {
  exitoso: CheckCircle2,
  fallido: XCircle,
  en_progreso: Loader2,
};

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const project = mockProjects.find((p) => p.id === id);
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('overview');
  const [isRestartModalOpen, setIsRestartModalOpen] = useState(false);
  const [isStopModalOpen, setIsStopModalOpen] = useState(false);
  const [restartStatus, setRestartStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  if (!project) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-text-secondary">Proyecto no encontrado.</p>
      </div>
    );
  }

  const planName = mockPlans.find((p) => p.id === project.plan)?.name ?? project.plan;
  const team = mockTeamMembers.filter((tm) => project.teamMembers.includes(tm.id));

  const handleRestart = () => {
    setRestartStatus('loading');
    setTimeout(() => {
      setRestartStatus('success');
      setTimeout(() => {
        setIsRestartModalOpen(false);
        setRestartStatus('idle');
        showToast(clientProject.restartSuccess, 'success');
      }, 1500);
    }, 2000);
  };

  const tabs = [
    { id: 'overview', label: clientProject.tabOverview, icon: <Eye size={16} /> },
    { id: 'metrics', label: clientProject.tabMetrics, icon: <BarChart3 size={16} /> },
    { id: 'deployments', label: clientProject.tabDeployments, icon: <Rocket size={16} /> },
    { id: 'actions', label: clientProject.tabActions, icon: <Settings size={16} /> },
  ];

  const deployRows = project.deploymentHistory.map((d) => {
    const StatusIcon = deployStatusIcon[d.status];
    return {
      date: d.date,
      version: <span className="font-mono text-xs">{d.version}</span>,
      status: (
        <Badge variant={deployStatusVariant[d.status]} icon={<StatusIcon size={12} />}>
          {clientProject[`deploy${d.status.charAt(0).toUpperCase() + d.status.slice(1).replace('_', '')}` as keyof typeof clientProject] ?? d.status}
        </Badge>
      ),
      description: d.description,
    };
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text font-display">{project.name}</h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1.5">
              <Globe size={14} className="text-text-secondary" />
              <span className="text-sm text-text-secondary font-mono">{project.domain}</span>
            </div>
            <Badge variant={statusVariant[project.status]} icon={<Circle size={8} fill="currentColor" />}>
              {statusLabels[project.status]}
            </Badge>
            <Badge variant="gold">{planName}</Badge>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-sm font-medium text-text-secondary mb-4">Información general</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary flex items-center gap-2"><Shield size={14} /> {clientProject.uptime}</span>
                <span className="text-sm font-semibold text-text">{project.uptimePercentage}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary flex items-center gap-2"><Globe size={14} /> {clientProject.environment}</span>
                <Badge variant={project.environment === 'produccion' ? 'success' : 'warning'}>
                  {project.environment === 'produccion' ? 'Producción' : 'Staging'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary flex items-center gap-2"><Clock size={14} /> {clientProject.createdAt}</span>
                <span className="text-sm text-text-muted">{project.createdAt}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary flex items-center gap-2"><Rocket size={14} /> Último despliegue</span>
                <span className="text-sm text-text-muted">{project.lastDeployment}</span>
              </div>
            </div>
          </Card>

          <div className="space-y-6">
            <Card>
              <h3 className="text-sm font-medium text-text-secondary mb-3 flex items-center gap-2">
                <Users size={14} /> {clientProject.team}
              </h3>
              <div className="space-y-2">
                {team.map((member) => (
                  <div key={member.id} className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ backgroundColor: member.avatarColor }}
                    >
                      {member.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">{member.name}</p>
                      <p className="text-xs text-text-secondary">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'metrics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-stagger">
            <Card>
              <p className="text-xs text-text-secondary mb-1">{clientProject.cpuUsage}</p>
              <p className="text-2xl font-bold text-text font-display">{project.metrics.cpu}%</p>
              <ProgressBar value={project.metrics.cpu} color={project.metrics.cpu > 80 ? 'danger' : 'primary'} size="sm" />
            </Card>
            <Card>
              <p className="text-xs text-text-secondary mb-1">{clientProject.ramUsage}</p>
              <p className="text-2xl font-bold text-text font-display">{project.metrics.ram}%</p>
              <ProgressBar value={project.metrics.ram} color={project.metrics.ram > 80 ? 'danger' : 'info'} size="sm" />
            </Card>
            <Card>
              <p className="text-xs text-text-secondary mb-1">{clientProject.storageUsage}</p>
              <p className="text-2xl font-bold text-text font-display">{project.metrics.storage} GB</p>
              <ProgressBar value={(project.metrics.storage / project.metrics.storageTotal) * 100} color="primary" size="sm" />
            </Card>
            <Card>
              <p className="text-xs text-text-secondary mb-1">{clientProject.bandwidthUsage}</p>
              <p className="text-2xl font-bold text-text font-display">{project.metrics.bandwidth} MB/s</p>
            </Card>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <MetricsChart data={project.metrics.cpuHistory} color="#D4AF37" label={`${clientProject.cpuUsage} (${clientProject.last24h})`} height={220} />
            </Card>
            <Card>
              <MetricsChart data={project.metrics.ramHistory} color="#3B82F6" label={`${clientProject.ramUsage} (${clientProject.last24h})`} height={220} />
            </Card>
          </div>
          <Card>
            <MetricsChart data={project.metrics.networkHistory} color="#22C55E" label={`${clientProject.bandwidthUsage} (${clientProject.last24h})`} unit=" MB/s" height={220} />
          </Card>
        </div>
      )}

      {activeTab === 'deployments' && (
        <Card>
          <Table
            columns={[
              { key: 'date', header: clientProject.deployDate },
              { key: 'version', header: clientProject.deployVersion },
              { key: 'status', header: clientProject.deployStatus },
              { key: 'description', header: clientProject.deployDescription },
            ]}
            data={deployRows}
          />
        </Card>
      )}

      {activeTab === 'actions' && (
        <Card>
          <h3 className="text-lg font-semibold text-text mb-2">{clientProject.actionsTitle}</h3>
          <p className="text-sm text-text-secondary mb-6">{clientProject.actionsDescription}</p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setIsRestartModalOpen(true)}>
              <RotateCw size={16} className="mr-2" />
              {clientProject.restartButton}
            </Button>
            {project.status === 'en_marcha' && (
              <Button variant="danger" onClick={() => setIsStopModalOpen(true)}>
                <Square size={16} className="mr-2" />
                {clientProject.stopButton}
              </Button>
            )}
            {project.status === 'detenido' && (
              <Button variant="secondary" onClick={() => showToast(clientProject.startSuccess, 'success')}>
                <Play size={16} className="mr-2" />
                {clientProject.startButton}
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Restart Modal */}
      <Modal
        isOpen={isRestartModalOpen}
        onClose={() => { if (restartStatus === 'idle') setIsRestartModalOpen(false); }}
        title={clientProject.restartModalTitle}
      >
        {restartStatus === 'idle' && (
          <div>
            <p className="text-sm text-text-secondary mb-6">{clientProject.restartModalQuestion}</p>
            <div className="flex gap-3 justify-end">
              <Button variant="ghost" onClick={() => setIsRestartModalOpen(false)}>{clientProject.restartModalCancel}</Button>
              <Button onClick={handleRestart}>{clientProject.restartModalConfirm}</Button>
            </div>
          </div>
        )}
        {restartStatus === 'loading' && (
          <div className="flex flex-col items-center py-8">
            <RotateCw size={32} className="text-primary animate-spin mb-4" />
            <p className="text-sm text-text-muted">{clientProject.restarting}</p>
          </div>
        )}
        {restartStatus === 'success' && (
          <div className="flex flex-col items-center py-8">
            <CheckCircle2 size={32} className="text-success mb-4" />
            <p className="text-sm text-text-muted">{clientProject.restartSuccess}</p>
          </div>
        )}
      </Modal>

      {/* Stop Modal */}
      <Modal
        isOpen={isStopModalOpen}
        onClose={() => setIsStopModalOpen(false)}
        title={clientProject.stopModalTitle}
      >
        <p className="text-sm text-text-secondary mb-6">{clientProject.stopModalQuestion}</p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setIsStopModalOpen(false)}>{clientProject.restartModalCancel}</Button>
          <Button variant="danger" onClick={() => { setIsStopModalOpen(false); showToast('Proyecto detenido', 'warning'); }}>
            {clientProject.stopModalConfirm}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
