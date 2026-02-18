'use client';

import { useState } from 'react';
import { mockProjects, mockClients, mockPlans } from '@/lib/mockData';
import { admin, statusLabels } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import SearchFilter from '@/components/ui/SearchFilter';
import ProgressBar from '@/components/ui/ProgressBar';
import Table from '@/components/ui/Table';
import { useToast } from '@/components/ui/Toast';
import { Circle, RotateCw, Eye } from 'lucide-react';
import Link from 'next/link';

const statusVariant: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
  en_marcha: 'success',
  revisando: 'warning',
  reiniciando: 'info',
  detenido: 'danger',
  actualizando: 'info',
};

export default function AdminProjectsPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [planFilter, setPlanFilter] = useState('');
  const [restartingProject, setRestartingProject] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const getClientName = (clientId: string) => mockClients.find((c) => c.id === clientId)?.name ?? clientId;
  const getPlanName = (planId: string) => mockPlans.find((p) => p.id === planId)?.name ?? planId;

  const filtered = mockProjects.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.domain.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || p.status === statusFilter;
    const matchPlan = !planFilter || p.plan === planFilter;
    return matchSearch && matchStatus && matchPlan;
  });

  const handleRestart = () => {
    if (!selectedProject) return;
    setRestartingProject(selectedProject);
    setIsModalOpen(false);
    setTimeout(() => {
      setRestartingProject(null);
      showToast(`${mockProjects.find(p => p.id === selectedProject)?.name} refrescado`, 'success');
    }, 2000);
  };

  const tableData = filtered.map((project) => ({
    name: (
      <div>
        <p className="font-medium text-text">{project.name}</p>
        <p className="text-xs text-text-secondary font-mono">{project.domain}</p>
      </div>
    ),
    client: getClientName(project.clientId),
    status: (
      <Badge variant={statusVariant[project.status]} icon={<Circle size={8} fill="currentColor" />}>
        {statusLabels[project.status]}
      </Badge>
    ),
    cpu: <ProgressBar value={project.metrics.cpu} color={project.metrics.cpu > 80 ? 'danger' : 'primary'} size="sm" showValue />,
    ram: <ProgressBar value={project.metrics.ram} color={project.metrics.ram > 80 ? 'danger' : 'info'} size="sm" showValue />,
    uptime: <span className="text-sm">{project.uptimePercentage}%</span>,
    plan: <Badge variant="gold">{getPlanName(project.plan)}</Badge>,
    actions: (
      <div className="flex items-center gap-2">
        <Link href={`/dashboard/project/${project.id}`}>
          <Button variant="ghost" size="sm"><Eye size={14} /></Button>
        </Link>
        <Button
          variant="secondary"
          size="sm"
          isLoading={restartingProject === project.id}
          onClick={(e) => { e.stopPropagation(); setSelectedProject(project.id); setIsModalOpen(true); }}
        >
          <RotateCw size={14} />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text font-display">{admin.projectsTitle}</h1>
        <Badge variant="gold">{filtered.length} proyectos</Badge>
      </div>

      <Card>
        <div className="space-y-4">
          <SearchFilter
            searchValue={search}
            onSearchChange={setSearch}
            placeholder={admin.searchPlaceholder}
            filters={[
              {
                key: 'status',
                label: admin.filterByStatus,
                value: statusFilter,
                onChange: setStatusFilter,
                options: [
                  { value: 'en_marcha', label: statusLabels.en_marcha },
                  { value: 'revisando', label: statusLabels.revisando },
                  { value: 'reiniciando', label: statusLabels.reiniciando },
                  { value: 'detenido', label: statusLabels.detenido },
                  { value: 'actualizando', label: statusLabels.actualizando },
                ],
              },
              {
                key: 'plan',
                label: admin.filterByPlan,
                value: planFilter,
                onChange: setPlanFilter,
                options: mockPlans.map((p) => ({ value: p.id, label: p.name })),
              },
            ]}
          />
          <Table
            columns={[
              { key: 'name', header: admin.project },
              { key: 'client', header: admin.client },
              { key: 'status', header: admin.status },
              { key: 'cpu', header: admin.cpu, width: '120px' },
              { key: 'ram', header: admin.ram, width: '120px' },
              { key: 'uptime', header: admin.uptimeLabel, width: '80px' },
              { key: 'plan', header: admin.plan },
              { key: 'actions', header: admin.actions, width: '100px' },
            ]}
            data={tableData}
            emptyMessage={admin.noResults}
          />
        </div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={admin.restartConfirmTitle}
        onConfirm={handleRestart}
        confirmLabel={admin.confirm}
        cancelLabel={admin.cancel}
      >
        {admin.restartConfirmQuestion}
      </Modal>
    </div>
  );
}
