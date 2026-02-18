'use client';

interface ProgressBarProps {
  value: number;
  color?: 'success' | 'warning' | 'danger' | 'primary' | 'info';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showValue?: boolean;
}

const colorClasses: Record<string, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  primary: 'bg-primary',
  info: 'bg-info',
};

const sizeClasses: Record<string, string> = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4',
};

export default function ProgressBar({ value, color = 'primary', size = 'md', label, showValue = false }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-xs text-text-secondary">{label}</span>}
          {showValue && <span className="text-xs font-medium text-text-muted">{Math.round(clamped)}%</span>}
        </div>
      )}
      <div className={`w-full rounded-full bg-white/5 ${sizeClasses[size]}`}>
        <div
          className={`${sizeClasses[size]} rounded-full ${colorClasses[color]} transition-all duration-500 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
