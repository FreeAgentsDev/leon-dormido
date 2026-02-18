'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FolderKanban, Users, CreditCard, Mail, Settings } from 'lucide-react';
import { navAdmin } from '@/lib/copy';

const menuItems = [
  { href: '/admin', label: navAdmin.dashboard, icon: LayoutDashboard, exact: true },
  { href: '/admin/projects', label: navAdmin.projects, icon: FolderKanban },
  { href: '/admin/clients', label: navAdmin.clients, icon: Users },
  { href: '/admin/plans', label: navAdmin.plans, icon: CreditCard },
  { href: '/admin/requests', label: navAdmin.requests, icon: Mail },
  { href: '/admin/settings', label: navAdmin.settings, icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-surface border-r border-border min-h-screen p-6">
      <div className="mb-8">
        <Link href="/admin" className="block">
          <Image
            src="/leondormido.png"
            alt="León Dormido - FreeAgents"
            width={160}
            height={96}
            className="object-contain rounded-2xl border-2 border-primary p-1"
            priority
          />
        </Link>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-background font-semibold'
                  : 'text-text-secondary hover:text-text hover:bg-white/5'
              }`}
            >
              <Icon size={18} strokeWidth={1.5} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
