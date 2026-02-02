'use client';

import { useState } from 'react';
import { mockProjects, mockPlans } from '@/lib/mockData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Circle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { clientProject } from '@/lib/copy';

export default function ProjectPage() {
  const project = mockProjects[0];
  const planName = mockPlans.find((p) => p.id === project.plan)?.name ?? project.plan;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRestarting, setIsRestarting] = useState(false);
  const [restartStatus, setRestartStatus] = useState<
    'idle' | 'loading' | 'success'
  >('idle');

  const handleRestart = () => {
    setIsRestarting(true);
    setRestartStatus('loading');

    setTimeout(() => {
      setRestartStatus('success');
      setIsRestarting(false);
      setTimeout(() => {
        setIsModalOpen(false);
        setRestartStatus('idle');
      }, 2000);
    }, 2000);
  };

  const isOnline = project.status === 'online';
  const statusLabel = isOnline ? clientProject.statusOnline : clientProject.statusOffline;

  return (
    <div>
      <h1 className="text-3xl font-bold text-text mb-8 tracking-tight font-display">
        {clientProject.pageTitle}
      </h1>

      <div className="space-y-6">
        <Card>
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-text font-display mb-2">
                {project.name}
              </h2>
              <p className="text-text-secondary mb-4">{project.domain}</p>
              <div className="flex items-center gap-3">
                <Badge
                  variant={isOnline ? 'success' : 'warning'}
                  icon={<Circle size={8} fill="currentColor" />}
                >
                  {statusLabel}
                </Badge>
                <Badge variant="gold">{planName}</Badge>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-border">
            <h3 className="text-lg font-semibold text-text font-display mb-4">
              {clientProject.actionsTitle}
            </h3>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              {clientProject.actionsDescription}
            </p>
            <Button variant="primary" onClick={() => setIsModalOpen(true)}>
              <RefreshCw size={18} strokeWidth={1.5} className="mr-2" />
              {clientProject.restartButton}
            </Button>
          </div>
        </Card>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => !isRestarting && setIsModalOpen(false)}
        title={clientProject.restartModalTitle}
        onConfirm={restartStatus === 'success' ? () => setIsModalOpen(false) : handleRestart}
        confirmLabel={
          restartStatus === 'loading'
            ? clientProject.restarting
            : restartStatus === 'success'
              ? clientProject.restartModalClose
              : clientProject.restartModalConfirm
        }
        cancelLabel={restartStatus === 'success' ? undefined : clientProject.restartModalCancel}
      >
        {restartStatus === 'idle' && (
          <p className="text-text-secondary leading-relaxed">
            {clientProject.restartModalQuestion}
          </p>
        )}
        {restartStatus === 'loading' && (
          <div className="text-center py-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-text-secondary">{clientProject.restarting}</p>
          </div>
        )}
        {restartStatus === 'success' && (
          <div className="text-center py-4">
            <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={24} className="text-white" strokeWidth={1.5} />
            </div>
            <p className="text-text-secondary leading-relaxed">
              {clientProject.restartSuccess}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
