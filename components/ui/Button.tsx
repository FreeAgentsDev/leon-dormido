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
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  };

  const baseStyles =
    `${sizeStyles[size]} rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`;
  
  const variants = {
    primary:
      'bg-primary text-background hover:bg-primary-soft active:bg-primary-dark font-semibold',
    secondary:
      'bg-transparent border border-border text-text hover:border-primary hover:text-primary',
    danger:
      'bg-danger text-white hover:bg-red-600 active:bg-red-800',
    ghost:
      'bg-transparent text-text-secondary hover:text-text hover:bg-surface',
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
