import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { X, Settings, Filter } from 'lucide-react';
import GenderFilter, { type GenderPreference } from './GenderFilter';
import MatchQualityIndicator from '@/components/matching/MatchQualityIndicator';
import { cn } from '@/lib/utils';

interface ChatSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  genderPreference: GenderPreference;
  onGenderChange: (value: GenderPreference) => void;
  isPremium: boolean;
  matchScore: number;
  sharedInterests: string[];
  sameLanguage: boolean;
  isConnected: boolean;
  onOpenPreferences: () => void;
}

const ChatSidebar: React.FC<ChatSidebarProps> = ({
  isOpen,
  onClose,
  genderPreference,
  onGenderChange,
  isPremium,
  matchScore,
  sharedInterests,
  sameLanguage,
  isConnected,
  onOpenPreferences,
}) => {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed right-0 top-0 h-full w-80 bg-card/95 backdrop-blur-xl border-l border-primary/20 shadow-2xl z-50 transition-transform duration-300 overflow-y-auto",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="sticky top-0 bg-card/95 backdrop-blur-xl border-b border-primary/20 p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold">Filters & Info</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Preferences Quick Access */}
          <Card className="glass-dark border-primary/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Your Preferences
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button
                onClick={onOpenPreferences}
                variant="outline"
                className="w-full"
                size="sm"
              >
                Edit Interests & Language
              </Button>
            </CardContent>
          </Card>

          {/* Gender Filter */}
          <Card className="glass-dark border-primary/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Gender Filter</CardTitle>
            </CardHeader>
            <CardContent>
              <GenderFilter
                value={genderPreference}
                onChange={onGenderChange}
                isPremium={isPremium}
              />
            </CardContent>
          </Card>

          {/* Match Quality - Only show when connected */}
          {isConnected && matchScore > 0 && (
            <div>
              <h3 className="text-sm font-semibold mb-2 px-1">Match Quality</h3>
              <MatchQualityIndicator
                score={matchScore}
                sharedInterests={sharedInterests}
                sameLanguage={sameLanguage}
              />
            </div>
          )}

          {/* Help Text */}
          {!isConnected && (
            <Card className="glass-dark border-primary/30 bg-primary/5">
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">
                  💡 Set your preferences to find better matches based on shared interests and language.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  );
};

export default ChatSidebar;
