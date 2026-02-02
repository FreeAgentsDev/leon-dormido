'use client';

import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { LogOut } from 'lucide-react';
import { admin, navAdmin } from '@/lib/copy';

export function AdminHeader() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-surface border-b border-border px-8 py-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text font-display">
          {admin.panelTitle}
        </h2>
        <div className="flex items-center gap-4">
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
