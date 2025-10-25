import React from 'react';

export type IconButtonVariant = 'default' | 'ghost' | 'select';

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variant?: IconButtonVariant;
  'aria-label': string;
}

/**
 * IconButton Component
 *
 * A reusable button component for icons with built-in accessibility and styling.
 * Supports different variants for different use cases.
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      variant = 'default',
      className = '',
      disabled = false,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const variantStyles: Record<IconButtonVariant, string> = {
      default:
        'rounded p-2 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
      ghost:
        'rounded p-1 transition-colors text-gray-400 hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:opacity-50 disabled:cursor-not-allowed',
      select:
        'transition-colors text-gray-400 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed',
    };

    return (
      <button
        ref={ref}
        type={type}
        className={`${variantStyles[variant]} ${className}`}
        disabled={disabled}
        {...props}
      >
        {icon}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';
