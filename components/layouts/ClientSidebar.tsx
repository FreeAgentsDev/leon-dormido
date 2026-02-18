'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Rocket, BarChart3, TrendingUp, HelpCircle, UserCircle } from 'lucide-react';
import { navClient } from '@/lib/copy';

const menuItems = [
  { href: '/dashboard', label: navClient.home, icon: LayoutDashboard },
  { href: '/dashboard/project', label: navClient.project, icon: Rocket },
  { href: '/dashboard/monitoring', label: navClient.monitoring, icon: BarChart3 },
  { href: '/dashboard/plan', label: navClient.plan, icon: TrendingUp },
  { href: '/dashboard/support', label: navClient.support, icon: HelpCircle },
  { href: '/dashboard/account', label: navClient.account, icon: UserCircle },
];

export function ClientSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-surface border-r border-border min-h-screen p-6">
      <div className="mb-8">
        <Link href="/dashboard" className="block">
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
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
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
