import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Sparkles } from 'lucide-react';
import { getMatchQuality, getSharedInterests } from '@/lib/matching';

interface MatchQualityIndicatorProps {
  score: number;
  sharedInterests: string[];
  sameLanguage: boolean;
}

const MatchQualityIndicator: React.FC<MatchQualityIndicatorProps> = ({
  score,
  sharedInterests,
  sameLanguage,
}) => {
  const quality = getMatchQuality(score);

  if (score === 0) {
    return null;
  }

  return (
    <Card className="glass-dark border-primary/30 shadow-xl">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl">
              {quality.emoji}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-sm font-bold ${quality.color}`}>
                {quality.label}
              </span>
              <Badge variant="secondary" className="text-xs px-2 py-0.5">
                {score}% Match
              </Badge>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {sameLanguage && (
                <Badge className="text-xs px-2 py-0.5 bg-secondary/50 text-secondary-foreground border-secondary/30">
                  Same Language
                </Badge>
              )}
              {sharedInterests.length > 0 && (
                <Badge className="text-xs px-2 py-0.5 bg-primary/20 text-primary border-primary/30">
                  <Heart className="w-3 h-3 mr-1" />
                  {sharedInterests.length} shared interest{sharedInterests.length > 1 ? 's' : ''}
                </Badge>
              )}
            </div>
          </div>
        </div>
        {sharedInterests.length > 0 && (
          <div className="mt-3 pt-3 border-t border-primary/20">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
              <Sparkles className="w-3 h-3" />
              <span className="font-semibold">You both like:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {sharedInterests.slice(0, 5).map((interest, index) => (
                <Badge
                  key={index}
                  className="text-xs px-2 py-0.5 bg-primary/30 text-primary-foreground border-primary/50"
                >
                  {interest}
                </Badge>
              ))}
              {sharedInterests.length > 5 && (
                <Badge className="text-xs px-2 py-0.5 bg-muted text-muted-foreground">
                  +{sharedInterests.length - 5} more
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MatchQualityIndicator;
