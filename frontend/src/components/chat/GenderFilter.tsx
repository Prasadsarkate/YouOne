import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Crown, Users, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FEATURE_FLAGS } from '@/config/features';

export type GenderPreference = 'both' | 'male' | 'female';

interface GenderFilterProps {
  value: GenderPreference;
  onChange: (value: GenderPreference) => void;
  isPremium?: boolean;
}

const GenderFilter: React.FC<GenderFilterProps> = ({
  value,
  onChange,
  isPremium = false,
}) => {
  const options: { value: GenderPreference; label: string; icon: string; premium: boolean }[] = [
    { value: 'both', label: 'Both', icon: '👥', premium: false },
    { value: 'male', label: 'Male', icon: '👨', premium: true },
    { value: 'female', label: 'Female', icon: '👩', premium: true },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-center gap-2 text-sm font-semibold text-muted-foreground">
        <Users className="w-4 h-4" />
        <span>Gender Filter</span>
      </div>
      
      <div className="grid grid-cols-3 gap-2">
        {options.map((option) => {
          const isSelected = value === option.value;
          const isLocked = option.premium && !isPremium;
          
          return (
            <Button
              key={option.value}
              onClick={() => onChange(option.value)}
              variant={isSelected ? 'default' : 'outline'}
              className={cn(
                "relative h-20 flex flex-col items-center justify-center gap-2 rounded-xl font-bold transition-all",
                isSelected && !isLocked && "ring-2 ring-primary shadow-lg scale-105",
                isLocked && FEATURE_FLAGS.PREMIUM_GENDER_FILTER && "border-yellow-500/50 hover:border-yellow-500",
                isLocked && !FEATURE_FLAGS.PREMIUM_GENDER_FILTER && "border-blue-500/50 hover:border-blue-500",
                !isSelected && !isLocked && "hover:bg-primary/10"
              )}
            >
              {/* Premium Badge */}
              {option.premium && (
                <Badge className={cn(
                  "absolute -top-2 -right-2 border-0 px-2 py-0.5 text-[10px] font-bold shadow-lg",
                  FEATURE_FLAGS.PREMIUM_GENDER_FILTER 
                    ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white"
                    : "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                )}>
                  {FEATURE_FLAGS.PREMIUM_GENDER_FILTER ? (
                    <>
                      <Crown className="w-3 h-3 mr-1" />
                      PRO
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3 h-3 mr-1" />
                      SOON
                    </>
                  )}
                </Badge>
              )}
              
              {/* Icon */}
              <span className="text-2xl">{option.icon}</span>
              
              {/* Label */}
              <span className={cn(
                "text-sm",
                isLocked && FEATURE_FLAGS.PREMIUM_GENDER_FILTER && "bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent",
                isLocked && !FEATURE_FLAGS.PREMIUM_GENDER_FILTER && "bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent"
              )}>
                {option.label}
              </span>
              
              {/* Lock Overlay */}
              {isLocked && (
                <div className={cn(
                  "absolute inset-0 rounded-xl flex items-center justify-center backdrop-blur-[1px]",
                  FEATURE_FLAGS.PREMIUM_GENDER_FILTER
                    ? "bg-gradient-to-br from-yellow-500/5 to-yellow-600/5"
                    : "bg-gradient-to-br from-blue-500/5 to-purple-600/5"
                )}>
                  {FEATURE_FLAGS.PREMIUM_GENDER_FILTER ? (
                    <Crown className="w-6 h-6 text-yellow-500 opacity-30" />
                  ) : (
                    <Sparkles className="w-6 h-6 text-blue-500 opacity-30" />
                  )}
                </div>
              )}
            </Button>
          );
        })}
      </div>
      
      {/* Info Text */}
      <p className="text-center text-xs text-muted-foreground">
        {isPremium ? (
          <span className="text-yellow-500 font-semibold flex items-center justify-center gap-1">
            <Crown className="w-3 h-3" />
            Premium Active
          </span>
        ) : FEATURE_FLAGS.PREMIUM_GENDER_FILTER ? (
          <span>
            Upgrade to <span className="text-yellow-500 font-semibold">Premium</span> to filter by gender
          </span>
        ) : (
          <span className="flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3 text-blue-500" />
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent font-semibold">
              Gender filtering coming soon!
            </span>
          </span>
        )}
      </p>
    </div>
  );
};

export default GenderFilter;
