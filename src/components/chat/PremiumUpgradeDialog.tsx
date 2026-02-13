import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Crown, Check, Sparkles, Zap, Shield, Heart } from 'lucide-react';

interface PremiumUpgradeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedGender?: 'male' | 'female';
}

const PremiumUpgradeDialog: React.FC<PremiumUpgradeDialogProps> = ({
  open,
  onOpenChange,
  selectedGender,
}) => {
  const benefits = [
    {
      icon: Heart,
      title: 'Gender Filter',
      description: 'Match with your preferred gender',
    },
    {
      icon: Zap,
      title: 'Unlimited Matches',
      description: 'Connect with unlimited people daily',
    },
    {
      icon: Shield,
      title: 'Ad-Free Experience',
      description: 'Enjoy uninterrupted video chats',
    },
    {
      icon: Crown,
      title: 'Priority Matching',
      description: 'Get matched faster with premium users',
    },
    {
      icon: Sparkles,
      title: 'Premium Badge',
      description: 'Stand out with a verified premium badge',
    },
    {
      icon: Check,
      title: 'HD Video Quality',
      description: 'Crystal clear video connections',
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl glass-dark border-primary/30 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow-2xl ring-4 ring-yellow-500/30">
              <Crown className="w-12 h-12 text-white" />
            </div>
          </div>
          <DialogTitle className="text-3xl font-bold text-center">
            <span className="bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 bg-clip-text text-transparent">
              Upgrade to Premium
            </span>
          </DialogTitle>
          <DialogDescription className="text-center text-base text-muted-foreground">
            Unlock exclusive features and enhance your RandomChat experience
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-6">
          {/* Selected Feature Highlight */}
          {selectedGender && (
            <Card className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border-2 border-yellow-500/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Heart className="w-6 h-6 text-yellow-500" />
                  <div>
                    <p className="font-bold text-foreground">
                      You selected: Match with {selectedGender === 'male' ? 'Males' : 'Females'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      This is a premium feature. Upgrade now to use gender filters!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl bg-card/50 border border-primary/20 hover:border-primary/40 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">{benefit.title}</h4>
                    <p className="text-xs text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pricing */}
          <div className="space-y-4">
            <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border-2 border-yellow-500/30">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Premium Membership</p>
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-5xl font-bold bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                        $9.99
                      </span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-green-500" />
                    <span>Cancel anytime • 7-day money-back guarantee</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <Button
              onClick={() => {
                window.location.href = '/pricing';
              }}
              className="w-full h-14 text-base font-bold rounded-xl shadow-xl bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white"
            >
              <Crown className="w-5 h-5 mr-2" />
              Upgrade to Premium Now
            </Button>

            <Button
              onClick={() => onOpenChange(false)}
              variant="ghost"
              className="w-full font-medium"
            >
              Maybe Later
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground pt-4 border-t border-primary/20">
            <div className="flex items-center gap-1">
              <Shield className="w-4 h-4" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-1">
              <Check className="w-4 h-4" />
              <span>10,000+ Premium Users</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PremiumUpgradeDialog;
