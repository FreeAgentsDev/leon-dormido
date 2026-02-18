'use client';

import { useState } from 'react';
import { mockClients, mockProjects, mockPlans, mockInvoices } from '@/lib/mockData';
import { admin } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import SearchFilter from '@/components/ui/SearchFilter';
import Table from '@/components/ui/Table';
import { Mail, Phone, Calendar, FolderKanban } from 'lucide-react';

const planNames: Record<string, string> = {};
mockPlans.forEach((p) => { planNames[p.id] = p.name; });

const invoiceStatusVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  pagada: 'success',
  pendiente: 'warning',
  vencida: 'danger',
};

export default function AdminClientsPage() {
  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [expandedClient, setExpandedClient] = useState<string | null>(null);

  const filtered = mockClients.filter((c) => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()) || c.company.toLowerCase().includes(search.toLowerCase());
    const matchPlan = !planFilter || c.plan === planFilter;
    const matchStatus = !statusFilter || c.status === statusFilter;
    return matchSearch && matchPlan && matchStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text font-display">{admin.clientsTitle}</h1>
        <Badge variant="gold">{filtered.length} clientes</Badge>
      </div>

      <SearchFilter
        searchValue={search}
        onSearchChange={setSearch}
        placeholder={admin.searchPlaceholder}
        filters={[
          {
            key: 'plan',
            label: admin.filterByPlan,
            value: planFilter,
            onChange: setPlanFilter,
            options: mockPlans.map((p) => ({ value: p.id, label: p.name })),
          },
          {
            key: 'status',
            label: admin.filterByStatus,
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { value: 'activo', label: 'Activo' },
              { value: 'inactivo', label: 'Inactivo' },
            ],
          },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-stagger">
        {filtered.map((client) => {
          const clientProjects = mockProjects.filter((p) => client.projects.includes(p.id));
          const clientInv = mockInvoices.filter((inv) => inv.clientId === client.id).slice(0, 3);
          const isExpanded = expandedClient === client.id;

          return (
            <Card key={client.id} className={`cursor-pointer transition-all ${isExpanded ? 'ring-1 ring-primary/30' : 'hover:border-border-gold'}`}>
              <div onClick={() => setExpandedClient(isExpanded ? null : client.id)}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                      style={{ backgroundColor: client.avatarColor }}
                    >
                      {client.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-text">{client.name}</h3>
                      <p className="text-xs text-text-secondary">{client.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={client.status === 'activo' ? 'success' : 'default'}>
                      {client.status === 'activo' ? 'Activo' : 'Inactivo'}
                    </Badge>
                    <Badge variant="gold">{planNames[client.plan] ?? client.plan}</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Mail size={13} /> <span className="text-xs truncate">{client.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Phone size={13} /> <span className="text-xs">{client.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary">
                    <FolderKanban size={13} /> <span className="text-xs">{clientProjects.length} proyecto{clientProjects.length !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Calendar size={13} /> <span className="text-xs">{client.registeredAt}</span>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-border space-y-4">
                  {/* Projects */}
                  <div>
                    <p className="text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Proyectos</p>
                    <div className="space-y-1">
                      {clientProjects.map((p) => (
                        <div key={p.id} className="flex items-center justify-between text-sm">
                          <span className="text-text-muted">{p.name}</span>
                          <Badge variant={p.status === 'en_marcha' ? 'success' : p.status === 'detenido' ? 'danger' : 'warning'} icon={<span className="w-1.5 h-1.5 rounded-full bg-current" />}>
                            {p.status === 'en_marcha' ? 'En marcha' : p.status === 'detenido' ? 'Detenido' : 'Revisando'}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Invoices */}
                  {clientInv.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Últimas facturas</p>
                      <Table
                        columns={[
                          { key: 'date', header: 'Fecha' },
                          { key: 'amount', header: 'Monto' },
                          { key: 'status', header: 'Estado' },
                        ]}
                        data={clientInv.map((inv) => ({
                          date: inv.date,
                          amount: `$${inv.amount.toLocaleString()} MXN`,
                          status: <Badge variant={invoiceStatusVariant[inv.status]}>{inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}</Badge>,
                        }))}
                      />
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
