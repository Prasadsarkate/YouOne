import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Crown, IndianRupee, Sparkles, Users, TrendingUp } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { createCreatorProfile, updateCreatorProfile } from '@/db/creator-api';
import { useToast } from '@/hooks/use-toast';
import type { CreatorProfile } from '@/types';

interface CreatorProfileSetupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  existingProfile?: CreatorProfile | null;
  onSuccess?: () => void;
}

/**
 * Creator Profile Setup Dialog
 * 
 * Allows female creators to set up their subscription profile
 * Platform takes 10% commission, creator gets 90%
 * 
 * NOTE: This feature is currently DISABLED via feature flags
 */
const CreatorProfileSetup: React.FC<CreatorProfileSetupProps> = ({
  open,
  onOpenChange,
  existingProfile,
  onSuccess,
}) => {
  const { profile } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    display_name: existingProfile?.display_name || profile?.nickname || '',
    bio: existingProfile?.bio || '',
    subscription_price_inr: existingProfile?.subscription_price_inr || 100,
  });

  const platformCommission = Math.floor(formData.subscription_price_inr * 0.1);
  const creatorEarnings = Math.floor(formData.subscription_price_inr * 0.9);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile?.id) return;

    setLoading(true);
    try {
      if (existingProfile) {
        await updateCreatorProfile(existingProfile.id, formData);
        toast({
          title: "✅ Profile Updated",
          description: "Your creator profile has been updated successfully!",
        });
      } else {
        await createCreatorProfile({
          user_id: profile.id,
          ...formData,
        });
        toast({
          title: "🎉 Creator Profile Created",
          description: "Welcome to the creator program! You can now start earning.",
        });
      }
      onSuccess?.();
      onOpenChange(false);
    } catch (error) {
      console.error('Error saving creator profile:', error);
      toast({
        title: "❌ Error",
        description: "Failed to save creator profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-2xl">
                {existingProfile ? 'Edit Creator Profile' : 'Become a Creator'}
              </DialogTitle>
              <DialogDescription>
                Set up your subscription and start earning from your content
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Display Name */}
          <div className="space-y-2">
            <Label htmlFor="display_name">Display Name *</Label>
            <Input
              id="display_name"
              value={formData.display_name}
              onChange={(e) => setFormData({ ...formData, display_name: e.target.value })}
              placeholder="Your creator name"
              required
              maxLength={50}
            />
            <p className="text-xs text-muted-foreground">
              This name will be shown to your subscribers
            </p>
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Tell your audience about yourself..."
              rows={4}
              maxLength={500}
            />
            <p className="text-xs text-muted-foreground">
              {formData.bio.length}/500 characters
            </p>
          </div>

          {/* Subscription Price */}
          <div className="space-y-2">
            <Label htmlFor="price">Monthly Subscription Price (INR) *</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="price"
                type="number"
                min="50"
                max="10000"
                step="10"
                value={formData.subscription_price_inr}
                onChange={(e) =>
                  setFormData({ ...formData, subscription_price_inr: parseInt(e.target.value) || 0 })
                }
                className="pl-10"
                required
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Minimum ₹50, Maximum ₹10,000 per month
            </p>
          </div>

          {/* Earnings Breakdown */}
          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span>Earnings Breakdown</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <div className="text-xs text-muted-foreground mb-1">Subscription</div>
                <div className="text-lg font-bold text-primary">
                  ₹{formData.subscription_price_inr}
                </div>
              </div>

              <div className="bg-background/50 rounded-lg p-3 text-center">
                <div className="text-xs text-muted-foreground mb-1">Platform (10%)</div>
                <div className="text-lg font-bold text-orange-500">₹{platformCommission}</div>
              </div>

              <div className="bg-background/50 rounded-lg p-3 text-center">
                <div className="text-xs text-muted-foreground mb-1">You Earn (90%)</div>
                <div className="text-lg font-bold text-green-500">₹{creatorEarnings}</div>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs text-muted-foreground">
              <Sparkles className="w-3 h-3 mt-0.5 flex-shrink-0" />
              <span>
                You keep 90% of every subscription. Platform fee covers payment processing, hosting,
                and support.
              </span>
            </div>
          </div>

          {/* Benefits */}
          <div className="space-y-2">
            <div className="text-sm font-semibold">Creator Benefits</div>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 text-xs">
                <Badge variant="secondary" className="w-6 h-6 rounded-full p-0 flex items-center justify-center">
                  ✓
                </Badge>
                <span>90% revenue share</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Badge variant="secondary" className="w-6 h-6 rounded-full p-0 flex items-center justify-center">
                  ✓
                </Badge>
                <span>Monthly payouts</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Badge variant="secondary" className="w-6 h-6 rounded-full p-0 flex items-center justify-center">
                  ✓
                </Badge>
                <span>Subscriber analytics</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Badge variant="secondary" className="w-6 h-6 rounded-full p-0 flex items-center justify-center">
                  ✓
                </Badge>
                <span>Priority support</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 gap-2" disabled={loading}>
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Crown className="w-4 h-4" />
                  {existingProfile ? 'Update Profile' : 'Create Profile'}
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreatorProfileSetup;
