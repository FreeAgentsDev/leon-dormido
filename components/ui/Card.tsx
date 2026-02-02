import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`bg-surface border border-border rounded-2xl p-6 shadow-lg ${className}`}
    >
      {children}
    </div>
  );
}
