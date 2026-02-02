'use client';

import { useState } from 'react';
import {
  mockSupportRequests,
  mockClients,
  mockProjects,
} from '@/lib/mockData';
import { admin } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { FileText, Lightbulb, MessageCircle, CheckCircle2 } from 'lucide-react';

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState(mockSupportRequests);

  const getClientName = (clientId: string) => {
    const client = mockClients.find((c) => c.id === clientId);
    return client?.name || 'Cliente desconocido';
  };

  const getProjectName = (projectId: string) => {
    const project = mockProjects.find((p) => p.id === projectId);
    return project?.name || 'Proyecto desconocido';
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      cambio: admin.change,
      mejora: admin.improve,
      duda: admin.question,
    };
    return labels[type] || type;
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, typeof FileText> = {
      cambio: FileText,
      mejora: Lightbulb,
      duda: MessageCircle,
    };
    return icons[type] || FileText;
  };

  const getStatusVariant = (status: string) => {
    const variants: Record<string, 'warning' | 'info' | 'success'> = {
      pendiente: 'warning',
      en_revision: 'info',
      resuelta: 'success',
    };
    return variants[status] || 'default';
  };

  const handleResolve = (requestId: string) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId ? { ...req, status: 'resuelta' as const } : req
      )
    );
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-text mb-8 tracking-tight font-display">
        {admin.requestsTitle}
      </h1>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-primary-subtle subtitle-style">
                  Cliente
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-primary-subtle subtitle-style">
                  Proyecto
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-primary-subtle subtitle-style">
                  Tipo
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-primary-subtle subtitle-style">
                  Mensaje
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-primary-subtle subtitle-style">
                  Estado
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-primary-subtle subtitle-style">
                  Acción
                </th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => {
                const TypeIcon = getTypeIcon(request.type);
                return (
                  <tr
                    key={request.id}
                    className="border-b border-border hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4 px-4 text-text-secondary">
                      {getClientName(request.clientId)}
                    </td>
                    <td className="py-4 px-4 text-text-secondary">
                      {getProjectName(request.projectId)}
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant="default">
                        <TypeIcon size={12} strokeWidth={1.5} className="mr-1" />
                        {getTypeLabel(request.type)}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-text-secondary max-w-xs truncate">
                        {request.message}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant={getStatusVariant(request.status)}>
                        {request.status === 'en_revision'
                          ? admin.inReview
                          : request.status === 'resuelta'
                            ? admin.resolved
                            : admin.pending}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      {request.status !== 'resuelta' && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleResolve(request.id)}
                        >
                          <CheckCircle2 size={16} strokeWidth={1.5} className="mr-1" />
                          {admin.resolve}
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
