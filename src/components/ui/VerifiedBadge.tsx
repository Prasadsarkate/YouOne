import React from 'react';
import { BadgeCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VerifiedBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showText?: boolean;
}

const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({ 
  size = 'md', 
  className,
  showText = false 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  return (
    <div className={cn('inline-flex items-center gap-1', className)}>
      <BadgeCheck 
        className={cn(
          sizeClasses[size],
          'text-blue-500 fill-blue-500/20'
        )} 
      />
      {showText && (
        <span className={cn(
          textSizeClasses[size],
          'font-medium text-blue-500'
        )}>
          Verified Creator
        </span>
      )}
    </div>
  );
};

export default VerifiedBadge;
