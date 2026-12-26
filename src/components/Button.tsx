import type { ButtonHTMLAttributes } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-500 border-transparent shadow-xs',
  secondary:
    'bg-white text-slate-800 hover:bg-slate-50 border-slate-300 shadow-xs dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700',
  danger: 'bg-rose-600 text-white hover:bg-rose-500 border-transparent shadow-xs',
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  disabled,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`inline-flex items-center justify-center rounded-lg border font-semibold transition focus:outline-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${disabled ? 'cursor-not-allowed opacity-50' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
