import { ReactNode } from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'default' | 'gold';
  icon?: ReactNode;
}

export function Badge({ children, variant = 'default', icon }: BadgeProps) {
  const variants = {
    success: 'bg-success/20 text-success border border-success/30',
    warning: 'bg-warning/20 text-warning border border-warning/30',
    danger: 'bg-danger/20 text-danger border border-danger/30',
    info: 'bg-info/20 text-info border border-info/30',
    default: 'bg-white/5 text-text-secondary border border-border',
    gold: 'bg-primary/15 text-primary-subtle border border-border-gold',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${variants[variant]}`}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      {children}
    </span>
  );
}
