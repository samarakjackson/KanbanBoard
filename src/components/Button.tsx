import React from 'react';

export type ButtonColor = 'violet' | 'gray' | 'white' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: ButtonColor;
  size?: ButtonSize;
  children: React.ReactNode;
}

/**
 * Button Component
 *
 * A reusable button component with different color variants and sizes.
 * By default, buttons are 'sm' on mobile and 'md' on desktop (responsive).
 * Supports all standard button props.
 */
export const Button: React.FC<ButtonProps> = ({
  color = 'violet',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles =
    'rounded font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';

  // Size styles - responsive by default (sm on mobile, specified size on desktop)
  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-3 py-1.5 text-sm md:px-4 md:py-2 md:text-base',
    lg: 'px-3 py-1.5 text-sm md:px-6 md:py-3 md:text-lg',
  };

  const colorStyles: Record<ButtonColor, string> = {
    violet:
      'bg-violet-600 text-white shadow-sm hover:bg-violet-700 focus:ring-violet-500',
    gray: 'bg-gray-600 text-white shadow-sm hover:bg-gray-700 focus:ring-gray-500',
    white:
      'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-violet-500',
    ghost: 'text-violet-600 hover:text-violet-800 focus:ring-violet-500',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${colorStyles[color]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
