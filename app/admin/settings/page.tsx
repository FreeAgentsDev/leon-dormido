'use client';

import { mockTeamMembers } from '@/lib/mockData';
import { adminSettings } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import Table from '@/components/ui/Table';
import { Building2, Bell, Users } from 'lucide-react';

export default function AdminSettingsPage() {
  const teamRows = mockTeamMembers.map((member) => ({
    name: (
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
          style={{ backgroundColor: member.avatarColor }}
        >
          {member.name.split(' ').map((n) => n[0]).join('')}
        </div>
        <span className="text-text-muted">{member.name}</span>
      </div>
    ),
    role: member.role,
    email: <span className="text-text-secondary">{member.email}</span>,
  }));

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text font-display">{adminSettings.pageTitle}</h1>
        <p className="text-text-secondary mt-1">{adminSettings.pageSubtitle}</p>
      </div>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <Building2 size={20} strokeWidth={1.5} />
          </div>
          <h2 className="text-lg font-semibold text-text">{adminSettings.generalTitle}</h2>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-text-secondary">{adminSettings.platformName}</span>
            <span className="text-sm font-medium text-text">León Dormido · FreeAgents</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-text-secondary">Versión</span>
            <Badge variant="default">v2.0.0</Badge>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-info/10 text-info">
            <Bell size={20} strokeWidth={1.5} />
          </div>
          <h2 className="text-lg font-semibold text-text">{adminSettings.notificationsTitle}</h2>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-text-muted">{adminSettings.emailNotifications}</span>
            <div className="w-10 h-6 bg-success/30 rounded-full relative cursor-pointer">
              <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-success rounded-full transition-all" />
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-text-muted">{adminSettings.slackNotifications}</span>
            <div className="flex items-center gap-2">
              <div className="w-10 h-6 bg-white/10 rounded-full relative cursor-pointer">
                <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-text-secondary rounded-full transition-all" />
              </div>
              <Badge variant="default">{adminSettings.comingSoon}</Badge>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <Users size={20} strokeWidth={1.5} />
          </div>
          <h2 className="text-lg font-semibold text-text">{adminSettings.teamTitle}</h2>
        </div>
        <Table
          columns={[
            { key: 'name', header: adminSettings.teamName },
            { key: 'role', header: adminSettings.teamRole },
            { key: 'email', header: adminSettings.teamEmail },
          ]}
          data={teamRows}
        />
      </Card>
    </div>
  );
}
