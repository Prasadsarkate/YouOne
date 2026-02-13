import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Crown, IndianRupee, Users, Sparkles, Check } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { createSubscription, createTransaction, hasActiveSubscription } from '@/db/creator-api';
import { useToast } from '@/hooks/use-toast';
import type { CreatorProfile } from '@/types';

interface CreatorCardProps {
  creator: CreatorProfile;
  onSubscribe?: () => void;
}

/**
 * Creator Card Component
 * 
 * Displays creator profile with subscription option
 * Shows pricing and subscriber count
 * 
 * NOTE: This feature is currently DISABLED via feature flags
 */
const CreatorCard: React.FC<CreatorCardProps> = ({ creator, onSubscribe }) => {
  const { profile } = useAuth();
  const { toast } = useToast();
  const [subscribeDialogOpen, setSubscribeDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Check subscription status
  React.useEffect(() => {
    if (profile?.id) {
      hasActiveSubscription(profile.id, creator.id).then(setIsSubscribed);
    }
  }, [profile?.id, creator.id]);

  const handleSubscribe = async () => {
    if (!profile?.id) {
      toast({
        title: "⚠️ Login Required",
        description: "Please login to subscribe to creators",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // Create subscription
      const subscription = await createSubscription(
        profile.id,
        creator.id,
        creator.subscription_price_inr
      );

      // Record transaction
      await createTransaction({
        subscription_id: subscription.id,
        subscriber_id: profile.id,
        creator_id: creator.id,
        amount_inr: creator.subscription_price_inr,
        transaction_type: 'subscription',
        payment_method: 'test', // In real implementation, use actual payment method
        payment_reference: `TEST-${Date.now()}`,
      });

      toast({
        title: "🎉 Subscription Successful",
        description: `You're now subscribed to ${creator.display_name}!`,
      });

      setIsSubscribed(true);
      setSubscribeDialogOpen(false);
      onSubscribe?.();
    } catch (error) {
      console.error('Subscription error:', error);
      toast({
        title: "❌ Subscription Failed",
        description: "Failed to process subscription. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const platformCommission = Math.floor(creator.subscription_price_inr * 0.1);
  const creatorEarnings = Math.floor(creator.subscription_price_inr * 0.9);

  return (
    <>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <CardHeader className="pb-4">
          <div className="flex items-start gap-4">
            <Avatar className="w-16 h-16 border-2 border-primary/20">
              <AvatarImage src={creator.profile_image_url || undefined} />
              <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-600 text-white text-xl">
                {creator.display_name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <CardTitle className="text-lg truncate">{creator.display_name}</CardTitle>
                <Badge className="bg-gradient-to-r from-pink-500 to-purple-600 text-white border-0 px-2 py-0.5">
                  <Crown className="w-3 h-3 mr-1" />
                  Creator
                </Badge>
              </div>

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{creator.total_subscribers} subscribers</span>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pb-4">
          {creator.bio && (
            <CardDescription className="line-clamp-2 mb-4">{creator.bio}</CardDescription>
          )}

          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Monthly Subscription</div>
                <div className="flex items-center gap-1 text-2xl font-bold text-primary">
                  <IndianRupee className="w-5 h-5" />
                  {creator.subscription_price_inr}
                </div>
              </div>
              {isSubscribed && (
                <Badge variant="secondary" className="gap-1">
                  <Check className="w-3 h-3" />
                  Subscribed
                </Badge>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter>
          <Button
            onClick={() => setSubscribeDialogOpen(true)}
            disabled={isSubscribed || !creator.is_active}
            className="w-full gap-2"
            variant={isSubscribed ? 'secondary' : 'default'}
          >
            {isSubscribed ? (
              <>
                <Check className="w-4 h-4" />
                Already Subscribed
              </>
            ) : (
              <>
                <Crown className="w-4 h-4" />
                Subscribe Now
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {/* Subscribe Confirmation Dialog */}
      <Dialog open={subscribeDialogOpen} onOpenChange={setSubscribeDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">Subscribe to {creator.display_name}</DialogTitle>
            <DialogDescription>
              Get exclusive access to this creator's content
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Creator Info */}
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Avatar className="w-12 h-12">
                <AvatarImage src={creator.profile_image_url || undefined} />
                <AvatarFallback className="bg-gradient-to-br from-pink-500 to-purple-600 text-white">
                  {creator.display_name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold">{creator.display_name}</div>
                <div className="text-sm text-muted-foreground">
                  {creator.total_subscribers} subscribers
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subscription Price</span>
                <span className="font-semibold">₹{creator.subscription_price_inr}/month</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Duration</span>
                <span className="font-semibold">30 days</span>
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-2">
              <div className="text-sm font-semibold">What you get:</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Badge variant="secondary" className="w-5 h-5 rounded-full p-0 flex items-center justify-center">
                    ✓
                  </Badge>
                  <span>Exclusive video chat access</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Badge variant="secondary" className="w-5 h-5 rounded-full p-0 flex items-center justify-center">
                    ✓
                  </Badge>
                  <span>Priority matching</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Badge variant="secondary" className="w-5 h-5 rounded-full p-0 flex items-center justify-center">
                    ✓
                  </Badge>
                  <span>Direct messaging</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Badge variant="secondary" className="w-5 h-5 rounded-full p-0 flex items-center justify-center">
                    ✓
                  </Badge>
                  <span>30-day access</span>
                </div>
              </div>
            </div>

            {/* Test Mode Notice */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
              <div className="text-xs text-blue-600 dark:text-blue-400">
                <strong>Test Mode:</strong> This is a demo transaction. No real payment will be
                processed.
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setSubscribeDialogOpen(false)}
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button onClick={handleSubscribe} className="flex-1 gap-2" disabled={loading}>
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Crown className="w-4 h-4" />
                  Subscribe ₹{creator.subscription_price_inr}
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CreatorCard;
