import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  rounded?: boolean;
  dot?: boolean;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ 
    className, 
    variant = 'default',
    size = 'md',
    rounded = true,
    dot = false,
    children,
    ...props 
  }, ref) => {
    const variants = {
      default: 'bg-gray-100 text-gray-800 border-gray-200',
      secondary: 'bg-blue-100 text-blue-800 border-blue-200',
      success: 'bg-green-100 text-green-800 border-green-200',
      warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      error: 'bg-red-100 text-red-800 border-red-200',
      info: 'bg-cyan-100 text-cyan-800 border-cyan-200'
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-sm',
      lg: 'px-3 py-1.5 text-base'
    };

    const dotVariants = {
      default: 'bg-gray-400',
      secondary: 'bg-blue-500',
      success: 'bg-green-500',
      warning: 'bg-yellow-500',
      error: 'bg-red-500',
      info: 'bg-cyan-500'
    };

    const baseClasses = 'inline-flex items-center font-medium border';
    const roundedClass = rounded ? 'rounded-full' : 'rounded-md';

    return (
      <div
        ref={ref}
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          roundedClass,
          className
        )}
        {...props}
      >
        {dot && (
          <div 
            className={cn(
              'w-2 h-2 rounded-full mr-1.5',
              dotVariants[variant]
            )}
          />
        )}
        {children}
      </div>
    );
  }
);

Badge.displayName = 'Badge';

// Status Badge Component
export interface StatusBadgeProps extends Omit<BadgeProps, 'variant'> {
  status: 'online' | 'offline' | 'busy' | 'away' | 'pending' | 'active' | 'inactive';
}

const StatusBadge = React.forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ status, ...props }, ref) => {
    const statusVariants = {
      online: 'success',
      active: 'success',
      busy: 'error',
      offline: 'default',
      inactive: 'default',
      away: 'warning',
      pending: 'warning'
    } as const;

    const statusLabels = {
      online: 'Online',
      offline: 'Offline',
      busy: 'Busy',
      away: 'Away',
      pending: 'Pending',
      active: 'Active',
      inactive: 'Inactive'
    };

    return (
      <Badge
        ref={ref}
        variant={statusVariants[status]}
        dot
        {...props}
      >
        {statusLabels[status]}
      </Badge>
    );
  }
);

StatusBadge.displayName = 'StatusBadge';

// Count Badge Component
export interface CountBadgeProps extends Omit<BadgeProps, 'children'> {
  count: number;
  max?: number;
  showZero?: boolean;
}

const CountBadge = React.forwardRef<HTMLDivElement, CountBadgeProps>(
  ({ count, max = 99, showZero = false, ...props }, ref) => {
    if (count === 0 && !showZero) {
      return null;
    }

    const displayCount = count > max ? `${max}+` : count.toString();

    return (
      <Badge
        ref={ref}
        size="sm"
        variant="error"
        {...props}
      >
        {displayCount}
      </Badge>
    );
  }
);

CountBadge.displayName = 'CountBadge';

export { Badge, StatusBadge, CountBadge };
