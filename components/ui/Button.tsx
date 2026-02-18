import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const sizeStyles = {
    sm: 'px-3.5 py-1.5 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3 text-base gap-2.5',
  };

  const baseStyles =
    `inline-flex items-center justify-center ${sizeStyles[size]} rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.97]`;

  const variants = {
    primary:
      'bg-primary text-background hover:bg-primary-soft hover:shadow-lg hover:shadow-primary/20 active:bg-primary-dark font-semibold',
    secondary:
      'bg-white/[0.03] border border-border text-text hover:border-primary/50 hover:text-primary hover:bg-primary/5',
    danger:
      'bg-danger/90 text-white hover:bg-danger hover:shadow-lg hover:shadow-danger/20',
    ghost:
      'bg-transparent text-text-secondary hover:text-text hover:bg-white/[0.04]',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          Cargando...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
