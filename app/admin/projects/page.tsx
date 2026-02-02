'use client';

import { useState } from 'react';
import { mockProjects, mockClients, mockPlans } from '@/lib/mockData';
import { admin } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Circle, Eye, RefreshCw } from 'lucide-react';

export default function AdminProjectsPage() {
  const [restartingProject, setRestartingProject] = useState<string | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const getClientName = (clientId: string) => {
    const client = mockClients.find((c) => c.id === clientId);
    return client?.name || 'Cliente desconocido';
  };

  const getPlanName = (planId: string) => mockPlans.find((p) => p.id === planId)?.name ?? planId;

  const handleRestart = (projectId: string) => {
    setSelectedProject(projectId);
    setIsModalOpen(true);
  };

  const confirmRestart = () => {
    if (selectedProject) {
      setRestartingProject(selectedProject);
      setTimeout(() => {
        setRestartingProject(null);
        setIsModalOpen(false);
        setSelectedProject(null);
      }, 2000);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-text mb-8 tracking-tight font-display">
        {admin.projectsTitle}
      </h1>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-primary-subtle subtitle-style">
                  Nombre del proyecto
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-primary-subtle subtitle-style">
                  Cliente
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-primary-subtle subtitle-style">
                  {admin.status}
                </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-primary-subtle subtitle-style">
                  {admin.plan}
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-primary-subtle subtitle-style">
                  {admin.actions}
                </th>
              </tr>
            </thead>
            <tbody>
              {mockProjects.map((project) => (
                <tr
                  key={project.id}
                  className="border-b border-border hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium text-text">{project.name}</p>
                      <p className="text-sm text-text-secondary">{project.domain}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-text-secondary">
                    {getClientName(project.clientId)}
                  </td>
                  <td className="py-4 px-4">
                    <Badge
                      variant={
                        project.status === 'online' ? 'success' : 'danger'
                      }
                      icon={<Circle size={8} fill="currentColor" />}
                    >
                      {project.status === 'online' ? 'Online' : 'Offline'}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant="gold">{getPlanName(project.plan)}</Badge>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye size={16} strokeWidth={1.5} className="mr-1" />
                        {admin.view}
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleRestart(project.id)}
                        isLoading={restartingProject === project.id}
                      >
                        <RefreshCw size={16} strokeWidth={1.5} className="mr-1" />
                        {admin.restart}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={admin.restartConfirmTitle}
        onConfirm={confirmRestart}
        confirmLabel={admin.confirm}
      >
        <p className="text-text-secondary leading-relaxed">
          {admin.restartConfirmQuestion}
        </p>
      </Modal>
    </div>
  );
}
