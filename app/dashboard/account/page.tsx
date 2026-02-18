'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { mockClients, mockPlans } from '@/lib/mockData';
import { clientAccount } from '@/lib/copy';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { User, Mail, Building2, Phone, Crown, Calendar, Shield, Bell, AlertTriangle, LogOut } from 'lucide-react';

export default function AccountPage() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const client = mockClients.find((c) => c.email === user?.email) ?? mockClients[0];
  const plan = mockPlans.find((p) => p.id === client.plan);

  const [emailNotifs, setEmailNotifs] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(true);
  const [projectAlerts, setProjectAlerts] = useState(true);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) return;
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    showToast(clientAccount.saved, 'success');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text font-display">{clientAccount.pageTitle}</h1>
        <p className="text-text-secondary mt-1">{clientAccount.pageSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <User size={20} strokeWidth={1.5} />
              </div>
              <h2 className="text-lg font-semibold text-text">{clientAccount.profileTitle}</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <User size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-secondary">{clientAccount.nameLabel}</span>
                </div>
                <span className="text-sm font-medium text-text">{client.name}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-secondary">{clientAccount.emailLabel}</span>
                </div>
                <span className="text-sm font-medium text-text">{client.email}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <Building2 size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-secondary">{clientAccount.companyLabel}</span>
                </div>
                <span className="text-sm font-medium text-text">{client.company}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-secondary">{clientAccount.phoneLabel}</span>
                </div>
                <span className="text-sm font-medium text-text">{client.phone}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <Crown size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-secondary">{clientAccount.planLabel}</span>
                </div>
                <Badge variant="gold">{plan?.name}</Badge>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <Calendar size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-secondary">{clientAccount.registeredLabel}</span>
                </div>
                <span className="text-sm text-text-muted">{client.registeredAt}</span>
              </div>
            </div>
          </Card>

          {/* Security */}
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-info/10 text-info">
                <Shield size={20} strokeWidth={1.5} />
              </div>
              <h2 className="text-lg font-semibold text-text">{clientAccount.securityTitle}</h2>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1.5">{clientAccount.currentPassword}</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 bg-white/5 border border-border rounded-xl text-sm text-text placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1.5">{clientAccount.newPassword}</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 bg-white/5 border border-border rounded-xl text-sm text-text placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1.5">{clientAccount.confirmPassword}</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 bg-white/5 border border-border rounded-xl text-sm text-text placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
              <Button type="submit" size="sm">
                {clientAccount.changePassword}
              </Button>
            </form>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Preferences */}
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <Bell size={20} strokeWidth={1.5} />
              </div>
              <h2 className="text-lg font-semibold text-text">{clientAccount.preferencesTitle}</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-text-muted">{clientAccount.emailNotifications}</span>
                <button
                  onClick={() => setEmailNotifs(!emailNotifs)}
                  className={`w-10 h-6 rounded-full relative transition-colors ${emailNotifs ? 'bg-success/30' : 'bg-white/10'}`}
                >
                  <div className={`absolute top-0.5 w-5 h-5 rounded-full transition-all ${emailNotifs ? 'right-0.5 bg-success' : 'left-0.5 bg-text-secondary'}`} />
                </button>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-text-muted">{clientAccount.weeklyReport}</span>
                <button
                  onClick={() => setWeeklyReport(!weeklyReport)}
                  className={`w-10 h-6 rounded-full relative transition-colors ${weeklyReport ? 'bg-success/30' : 'bg-white/10'}`}
                >
                  <div className={`absolute top-0.5 w-5 h-5 rounded-full transition-all ${weeklyReport ? 'right-0.5 bg-success' : 'left-0.5 bg-text-secondary'}`} />
                </button>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-text-muted">{clientAccount.alertsLabel}</span>
                <button
                  onClick={() => setProjectAlerts(!projectAlerts)}
                  className={`w-10 h-6 rounded-full relative transition-colors ${projectAlerts ? 'bg-success/30' : 'bg-white/10'}`}
                >
                  <div className={`absolute top-0.5 w-5 h-5 rounded-full transition-all ${projectAlerts ? 'right-0.5 bg-success' : 'left-0.5 bg-text-secondary'}`} />
                </button>
              </div>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="border-danger/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-danger/10 text-danger">
                <AlertTriangle size={20} strokeWidth={1.5} />
              </div>
              <h2 className="text-lg font-semibold text-text">{clientAccount.dangerZone}</h2>
            </div>
            <p className="text-sm text-text-secondary mb-4">{clientAccount.dangerDescription}</p>
            <div className="space-y-2">
              <Button variant="danger" size="sm" className="w-full justify-start" onClick={() => showToast('Funcionalidad deshabilitada en demo', 'warning')}>
                <AlertTriangle size={16} className="mr-2" />
                {clientAccount.deleteAccount}
              </Button>
              <Button variant="ghost" size="sm" className="w-full justify-start" onClick={logout}>
                <LogOut size={16} className="mr-2" />
                {clientAccount.logoutButton}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
