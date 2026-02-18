'use client';

import { useState } from 'react';
import { mockSupportRequests, mockClients, mockProjects } from '@/lib/mockData';
import type { SupportRequest } from '@/lib/mockData';
import { admin, pqrs } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import SearchFilter from '@/components/ui/SearchFilter';
import { useToast } from '@/components/ui/Toast';
import { FileText, Lightbulb, AlertTriangle, MessageCircle, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

const typeVariant: Record<string, 'info' | 'warning' | 'danger' | 'success'> = {
  peticion: 'info',
  queja: 'warning',
  reclamo: 'danger',
  sugerencia: 'success',
};

const typeIcons: Record<string, typeof FileText> = {
  peticion: FileText,
  queja: AlertTriangle,
  reclamo: AlertTriangle,
  sugerencia: Lightbulb,
};

const priorityVariant: Record<string, 'danger' | 'warning' | 'info'> = {
  alta: 'danger',
  media: 'warning',
  baja: 'info',
};

const statusVariant: Record<string, 'warning' | 'info' | 'success' | 'default'> = {
  pendiente: 'warning',
  en_revision: 'info',
  resuelta: 'success',
  cerrada: 'default',
};

const statusLabel: Record<string, string> = {
  pendiente: admin.pending,
  en_revision: admin.inReview,
  resuelta: admin.resolved,
  cerrada: admin.closed,
};

export default function AdminRequestsPage() {
  const { showToast } = useToast();
  const [requests, setRequests] = useState<SupportRequest[]>([...mockSupportRequests]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [expandedRequest, setExpandedRequest] = useState<string | null>(null);

  const getClientName = (id: string) => mockClients.find((c) => c.id === id)?.name ?? id;
  const getProjectName = (id: string) => mockProjects.find((p) => p.id === id)?.name ?? id;

  const handleResolve = (reqId: string) => {
    setRequests((prev) => prev.map((r) => r.id === reqId ? { ...r, status: 'resuelta' as const, resolvedAt: '2026-02-14' } : r));
    showToast(`${reqId} marcada como resuelta`, 'success');
  };

  const filtered = requests.filter((r) => {
    const matchSearch = !search || r.subject.toLowerCase().includes(search.toLowerCase()) || r.id.toLowerCase().includes(search.toLowerCase());
    const matchType = !typeFilter || r.type === typeFilter;
    const matchPriority = !priorityFilter || r.priority === priorityFilter;
    const matchStatus = !statusFilter || r.status === statusFilter;
    return matchSearch && matchType && matchPriority && matchStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text font-display">{admin.requestsTitle}</h1>
        <Badge variant="gold">{filtered.length} solicitudes</Badge>
      </div>

      <Card>
        <div className="space-y-4">
          <SearchFilter
            searchValue={search}
            onSearchChange={setSearch}
            placeholder={admin.searchPlaceholder}
            filters={[
              {
                key: 'type', label: admin.filterByType, value: typeFilter, onChange: setTypeFilter,
                options: [
                  { value: 'peticion', label: pqrs.peticion },
                  { value: 'queja', label: pqrs.queja },
                  { value: 'reclamo', label: pqrs.reclamo },
                  { value: 'sugerencia', label: pqrs.sugerencia },
                ],
              },
              {
                key: 'priority', label: admin.filterByPriority, value: priorityFilter, onChange: setPriorityFilter,
                options: [
                  { value: 'alta', label: pqrs.priorityAlta },
                  { value: 'media', label: pqrs.priorityMedia },
                  { value: 'baja', label: pqrs.priorityBaja },
                ],
              },
              {
                key: 'status', label: admin.filterByStatus, value: statusFilter, onChange: setStatusFilter,
                options: [
                  { value: 'pendiente', label: admin.pending },
                  { value: 'en_revision', label: admin.inReview },
                  { value: 'resuelta', label: admin.resolved },
                  { value: 'cerrada', label: admin.closed },
                ],
              },
            ]}
          />

          <div className="space-y-2">
            {filtered.map((req) => {
              const TypeIcon = typeIcons[req.type] ?? MessageCircle;
              const isExpanded = expandedRequest === req.id;
              return (
                <div key={req.id} className="border border-border/50 rounded-xl overflow-hidden">
                  <div
                    className="flex items-center gap-4 px-4 py-3 hover:bg-white/[0.02] cursor-pointer transition-colors"
                    onClick={() => setExpandedRequest(isExpanded ? null : req.id)}
                  >
                    <span className="text-xs font-mono text-text-secondary w-24 shrink-0">{req.id}</span>
                    <Badge variant={typeVariant[req.type]} icon={<TypeIcon size={12} />}>
                      {pqrs[req.type as keyof typeof pqrs]}
                    </Badge>
                    <span className="text-sm text-text-muted flex-1 truncate">{req.subject}</span>
                    <Badge variant={priorityVariant[req.priority]}>
                      {pqrs[`priority${req.priority.charAt(0).toUpperCase() + req.priority.slice(1)}` as keyof typeof pqrs]}
                    </Badge>
                    <Badge variant={statusVariant[req.status]}>{statusLabel[req.status]}</Badge>
                    <span className="text-xs text-text-secondary w-24">{req.createdAt}</span>
                    {isExpanded ? <ChevronUp size={16} className="text-text-secondary" /> : <ChevronDown size={16} className="text-text-secondary" />}
                  </div>

                  {isExpanded && (
                    <div className="px-4 py-4 bg-white/[0.01] border-t border-border/50 space-y-4">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div><span className="text-xs text-text-secondary block">{admin.client}</span><span className="text-text-muted">{getClientName(req.clientId)}</span></div>
                        <div><span className="text-xs text-text-secondary block">{admin.project}</span><span className="text-text-muted">{getProjectName(req.projectId)}</span></div>
                        <div><span className="text-xs text-text-secondary block">{admin.category}</span><span className="text-text-muted">{pqrs[`category${req.category.charAt(0).toUpperCase() + req.category.slice(1)}` as keyof typeof pqrs] ?? req.category}</span></div>
                        <div><span className="text-xs text-text-secondary block">{admin.assignedTo}</span><span className="text-text-muted">{req.assignedTo ?? '—'}</span></div>
                      </div>

                      <div>
                        <p className="text-sm text-text-muted">{req.message}</p>
                      </div>

                      {req.thread.length > 0 && (
                        <div>
                          <p className="text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">{admin.thread}</p>
                          <div className="space-y-2">
                            {req.thread.map((msg) => (
                              <div key={msg.id} className={`p-3 rounded-lg text-sm ${msg.authorType === 'admin' ? 'bg-primary/5 border border-border-gold' : 'bg-white/[0.03] border border-border/50'}`}>
                                <div className="flex items-center justify-between mb-1">
                                  <span className={`text-xs font-medium ${msg.authorType === 'admin' ? 'text-primary' : 'text-text-muted'}`}>{msg.author}</span>
                                  <span className="text-xs text-text-secondary">{msg.createdAt}</span>
                                </div>
                                <p className="text-text-muted">{msg.message}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2 pt-2">
                        {req.status === 'pendiente' && (
                          <Button size="sm" onClick={() => {
                            setRequests(prev => prev.map(r => r.id === req.id ? { ...r, status: 'en_revision' as const } : r));
                            showToast(`${req.id} en revisión`, 'info');
                          }}>
                            Tomar solicitud
                          </Button>
                        )}
                        {(req.status === 'pendiente' || req.status === 'en_revision') && (
                          <Button variant="secondary" size="sm" onClick={() => handleResolve(req.id)}>
                            <CheckCircle2 size={14} className="mr-1" />
                            {admin.resolve}
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            {filtered.length === 0 && (
              <p className="text-center py-8 text-text-secondary text-sm">{admin.noResults}</p>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
