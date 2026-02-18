'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { LogOut, Bell } from 'lucide-react';
import { admin, navAdmin, notifications as notifCopy } from '@/lib/copy';
import { mockNotifications } from '@/lib/mockData';

export function AdminHeader() {
  const { user, logout } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = mockNotifications.filter((n) => !n.read).length;

  return (
    <header className="bg-surface border-b border-border px-8 py-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text font-display">
          {admin.panelTitle}
        </h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-xl text-text-secondary hover:text-text hover:bg-white/5 transition-all"
            >
              <Bell size={18} strokeWidth={1.5} />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-danger rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-surface-elevated border border-border rounded-2xl shadow-xl z-50 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                  <span className="text-sm font-medium text-text">{notifCopy.title}</span>
                  <button className="text-xs text-primary hover:text-primary-soft transition-colors">
                    {notifCopy.markAllRead}
                  </button>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {mockNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={`px-4 py-3 border-b border-border/50 hover:bg-white/[0.02] transition-colors ${
                        !n.read ? 'bg-white/[0.02]' : ''
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {!n.read && <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />}
                        <div className={!n.read ? '' : 'ml-4'}>
                          <p className="text-sm font-medium text-text-muted">{n.title}</p>
                          <p className="text-xs text-text-secondary mt-0.5">{n.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <span className="text-sm text-text-secondary">{user?.name}</span>
          <Button variant="ghost" onClick={logout} size="sm">
            <LogOut size={16} strokeWidth={1.5} className="mr-2" />
            {navAdmin.logout}
          </Button>
        </div>
      </div>
    </header>
  );
}
