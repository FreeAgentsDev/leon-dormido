'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { mockSupportRequests, mockClients } from '@/lib/mockData';
import { clientSupport, pqrs } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import Table from '@/components/ui/Table';
import { useToast } from '@/components/ui/Toast';
import { Send, FileText, Lightbulb, AlertTriangle, MessageCircle } from 'lucide-react';

const typeOptions = [
  { value: 'peticion', label: clientSupport.typePeticion },
  { value: 'queja', label: clientSupport.typeQueja },
  { value: 'reclamo', label: clientSupport.typeReclamo },
  { value: 'sugerencia', label: clientSupport.typeSugerencia },
];

const priorityOptions = [
  { value: 'baja', label: clientSupport.priorityBaja },
  { value: 'media', label: clientSupport.priorityMedia },
  { value: 'alta', label: clientSupport.priorityAlta },
];

const categoryOptions = [
  { value: 'tecnico', label: clientSupport.categoryTecnico },
  { value: 'facturacion', label: clientSupport.categoryFacturacion },
  { value: 'funcionalidad', label: clientSupport.categoryFuncionalidad },
  { value: 'otro', label: clientSupport.categoryOtro },
];

const typeVariant: Record<string, 'info' | 'warning' | 'danger' | 'success'> = {
  peticion: 'info',
  queja: 'warning',
  reclamo: 'danger',
  sugerencia: 'success',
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
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  resuelta: 'Resuelta',
  cerrada: 'Cerrada',
};

const typeIcons: Record<string, typeof FileText> = {
  peticion: FileText,
  queja: AlertTriangle,
  reclamo: AlertTriangle,
  sugerencia: Lightbulb,
};

export default function SupportPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const client = mockClients.find((c) => c.email === user?.email) ?? mockClients[0];

  const [requestType, setRequestType] = useState('peticion');
  const [priority, setPriority] = useState('media');
  const [category, setCategory] = useState('tecnico');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clientRequests = mockSupportRequests
    .filter((r) => r.clientId === client.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubject('');
      setMessage('');
      showToast(clientSupport.successTitle, 'success');
    }, 1500);
  };

  const historyRows = clientRequests.map((req) => {
    const TypeIcon = typeIcons[req.type] ?? MessageCircle;
    return {
      id: <span className="font-mono text-xs">{req.id}</span>,
      subject: req.subject,
      type: (
        <Badge variant={typeVariant[req.type]} icon={<TypeIcon size={12} />}>
          {pqrs[req.type as keyof typeof pqrs]}
        </Badge>
      ),
      priority: (
        <Badge variant={priorityVariant[req.priority]}>
          {pqrs[`priority${req.priority.charAt(0).toUpperCase() + req.priority.slice(1)}` as keyof typeof pqrs]}
        </Badge>
      ),
      status: <Badge variant={statusVariant[req.status]}>{statusLabel[req.status]}</Badge>,
      date: req.createdAt,
    };
  });

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text font-display">{clientSupport.pageTitle}</h1>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-text mb-1">{clientSupport.cardTitle}</h2>
        <p className="text-sm text-text-secondary mb-6">{clientSupport.cardDescription}</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1.5">{clientSupport.subjectLabel}</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={clientSupport.subjectPlaceholder}
              className="w-full px-4 py-2.5 bg-white/5 border border-border rounded-xl text-sm text-text placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
              required
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Select options={typeOptions} value={requestType} onChange={setRequestType} label={clientSupport.typeLabel} />
            <Select options={priorityOptions} value={priority} onChange={setPriority} label={clientSupport.priorityLabel} />
            <Select options={categoryOptions} value={category} onChange={setCategory} label={clientSupport.categoryLabel} />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1.5">{clientSupport.messageLabel}</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={clientSupport.messagePlaceholder}
              rows={5}
              className="w-full px-4 py-2.5 bg-white/5 border border-border rounded-xl text-sm text-text placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              required
            />
          </div>
          <Button type="submit" isLoading={isSubmitting}>
            <Send size={16} className="mr-2" />
            {clientSupport.submitButton}
          </Button>
        </form>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-text mb-4">{clientSupport.historyTitle}</h2>
        <Table
          columns={[
            { key: 'id', header: clientSupport.historyId, width: '100px' },
            { key: 'subject', header: clientSupport.historySubject },
            { key: 'type', header: clientSupport.historyType },
            { key: 'priority', header: clientSupport.historyPriority },
            { key: 'status', header: clientSupport.historyStatus },
            { key: 'date', header: clientSupport.historyDate, width: '100px' },
          ]}
          data={historyRows}
          emptyMessage={clientSupport.historyEmpty}
        />
      </Card>
    </div>
  );
}
