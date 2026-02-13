/**
 * Creator Subscription API
 * 
 * API functions for managing creator subscriptions, transactions, and payouts
 * Platform commission: 10% | Creator earnings: 90%
 */

import { supabase } from '@/lib/supabase';
import type {
  CreatorProfile,
  CreatorSubscription,
  CreatorTransaction,
  CreatorPayoutRequest,
  CommissionCalculation,
} from '@/types';

// ============================================================================
// CREATOR PROFILES
// ============================================================================

/**
 * Get all active creator profiles
 */
export const getActiveCreators = async (): Promise<CreatorProfile[]> => {
  const { data, error } = await supabase
    .from('creator_profiles')
    .select('*')
    .eq('is_active', true)
    .order('total_subscribers', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

/**
 * Get creator profile by user ID
 */
export const getCreatorByUserId = async (userId: string): Promise<CreatorProfile | null> => {
  const { data, error } = await supabase
    .from('creator_profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  return data;
};

/**
 * Get creator profile by ID
 */
export const getCreatorById = async (creatorId: string): Promise<CreatorProfile | null> => {
  const { data, error } = await supabase
    .from('creator_profiles')
    .select('*')
    .eq('id', creatorId)
    .maybeSingle();

  if (error) throw error;
  return data;
};

/**
 * Create creator profile
 */
export const createCreatorProfile = async (profile: {
  user_id: string;
  display_name: string;
  bio?: string;
  profile_image_url?: string;
  subscription_price_inr: number;
}): Promise<CreatorProfile> => {
  const { data, error } = await supabase
    .from('creator_profiles')
    .insert(profile)
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Update creator profile
 */
export const updateCreatorProfile = async (
  creatorId: string,
  updates: Partial<CreatorProfile>
): Promise<CreatorProfile> => {
  const { data, error } = await supabase
    .from('creator_profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', creatorId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Toggle creator profile active status
 */
export const toggleCreatorStatus = async (
  creatorId: string,
  isActive: boolean
): Promise<CreatorProfile> => {
  return updateCreatorProfile(creatorId, { is_active: isActive });
};

// ============================================================================
// SUBSCRIPTIONS
// ============================================================================

/**
 * Calculate commission (10% platform, 90% creator)
 */
export const calculateCommission = (amountInr: number): CommissionCalculation => {
  const platformCommission = Math.floor(amountInr * 0.1);
  const creatorEarnings = Math.floor(amountInr * 0.9);
  return { platform_commission: platformCommission, creator_earnings: creatorEarnings };
};

/**
 * Check if user has active subscription to creator
 */
export const hasActiveSubscription = async (
  subscriberId: string,
  creatorId: string
): Promise<boolean> => {
  const { data, error } = await supabase.rpc('has_active_subscription', {
    p_subscriber_id: subscriberId,
    p_creator_id: creatorId,
  });

  if (error) throw error;
  return data || false;
};

/**
 * Get user's subscriptions
 */
export const getUserSubscriptions = async (userId: string): Promise<CreatorSubscription[]> => {
  const { data, error } = await supabase
    .from('creator_subscriptions')
    .select('*')
    .eq('subscriber_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

/**
 * Get creator's subscribers
 */
export const getCreatorSubscribers = async (creatorId: string): Promise<CreatorSubscription[]> => {
  const { data, error } = await supabase
    .from('creator_subscriptions')
    .select('*')
    .eq('creator_id', creatorId)
    .eq('status', 'active')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

/**
 * Create subscription
 */
export const createSubscription = async (
  subscriberId: string,
  creatorId: string,
  priceInr: number,
  durationDays: number = 30
): Promise<CreatorSubscription> => {
  const commission = calculateCommission(priceInr);
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + durationDays);

  const { data, error } = await supabase
    .from('creator_subscriptions')
    .insert({
      subscriber_id: subscriberId,
      creator_id: creatorId,
      subscription_price_inr: priceInr,
      platform_commission_inr: commission.platform_commission,
      creator_earnings_inr: commission.creator_earnings,
      status: 'active',
      expires_at: expiresAt.toISOString(),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Cancel subscription
 */
export const cancelSubscription = async (subscriptionId: string): Promise<CreatorSubscription> => {
  const { data, error } = await supabase
    .from('creator_subscriptions')
    .update({ status: 'cancelled', updated_at: new Date().toISOString() })
    .eq('id', subscriptionId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// ============================================================================
// TRANSACTIONS
// ============================================================================

/**
 * Create transaction record
 */
export const createTransaction = async (transaction: {
  subscription_id: string;
  subscriber_id: string;
  creator_id: string;
  amount_inr: number;
  transaction_type?: 'subscription' | 'renewal' | 'refund';
  payment_method?: string;
  payment_reference?: string;
}): Promise<CreatorTransaction> => {
  const commission = calculateCommission(transaction.amount_inr);

  const { data, error } = await supabase
    .from('creator_transactions')
    .insert({
      ...transaction,
      platform_commission_inr: commission.platform_commission,
      creator_earnings_inr: commission.creator_earnings,
      transaction_type: transaction.transaction_type || 'subscription',
      payment_status: 'completed',
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Get user's transactions
 */
export const getUserTransactions = async (userId: string): Promise<CreatorTransaction[]> => {
  const { data, error } = await supabase
    .from('creator_transactions')
    .select('*')
    .eq('subscriber_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

/**
 * Get creator's earnings transactions
 */
export const getCreatorTransactions = async (creatorId: string): Promise<CreatorTransaction[]> => {
  const { data, error } = await supabase
    .from('creator_transactions')
    .select('*')
    .eq('creator_id', creatorId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

/**
 * Get creator's total earnings
 */
export const getCreatorEarnings = async (
  creatorId: string
): Promise<{ total: number; pending: number; paid: number }> => {
  const transactions = await getCreatorTransactions(creatorId);

  const total = transactions.reduce((sum, t) => sum + t.creator_earnings_inr, 0);
  const pending = total; // In real implementation, subtract paid amounts
  const paid = 0; // In real implementation, sum completed payouts

  return { total, pending, paid };
};

// ============================================================================
// PAYOUT REQUESTS
// ============================================================================

/**
 * Create payout request
 */
export const createPayoutRequest = async (
  creatorId: string,
  amountInr: number,
  bankDetails?: Record<string, unknown>
): Promise<CreatorPayoutRequest> => {
  const { data, error } = await supabase
    .from('creator_payout_requests')
    .insert({
      creator_id: creatorId,
      amount_inr: amountInr,
      bank_details: bankDetails,
      status: 'pending',
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Get creator's payout requests
 */
export const getCreatorPayoutRequests = async (
  creatorId: string
): Promise<CreatorPayoutRequest[]> => {
  const { data, error } = await supabase
    .from('creator_payout_requests')
    .select('*')
    .eq('creator_id', creatorId)
    .order('requested_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

/**
 * Update payout request status (admin only)
 */
export const updatePayoutStatus = async (
  payoutId: string,
  status: 'processing' | 'completed' | 'rejected',
  adminNotes?: string
): Promise<CreatorPayoutRequest> => {
  const { data, error } = await supabase
    .from('creator_payout_requests')
    .update({
      status,
      admin_notes: adminNotes,
      processed_at: new Date().toISOString(),
    })
    .eq('id', payoutId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// ============================================================================
// CREATOR APPLICATIONS
// ============================================================================

/**
 * Submit creator application
 */
export const submitCreatorApplication = async (application: {
  user_id: string;
  bio: string;
  social_links: Record<string, string>;
  verification_video_url: string;
  terms_accepted: boolean;
}) => {
  const { data, error } = await supabase
    .from('creator_applications')
    .insert(application)
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Get user's creator application
 */
export const getUserCreatorApplication = async (userId: string) => {
  const { data, error } = await supabase
    .from('creator_applications')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  return data;
};

/**
 * Update creator subscription price
 */
export const updateCreatorSubscriptionPrice = async (
  userId: string,
  price: number
) => {
  const { data, error } = await supabase
    .from('creator_profiles')
    .update({ subscription_price: price })
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Get creator's subscribers with profile info
 */
export const getCreatorSubscribersWithProfiles = async (creatorUserId: string) => {
  const { data, error } = await supabase
    .from('subscriptions')
    .select(`
      *,
      profiles:subscriber_id (
        nickname,
        avatar_url,
        email
      )
    `)
    .eq('creator_id', creatorUserId)
    .eq('status', 'active')
    .order('started_at', { ascending: false });

  if (error) throw error;
  return data;
};

/**
 * Request payout
 */
export const requestPayout = async (
  creatorId: string,
  amount: number,
  paymentMethod: string,
  paymentDetails: Record<string, unknown>
) => {
  const { data, error } = await supabase
    .from('payout_requests')
    .insert({
      creator_id: creatorId,
      amount,
      payment_method: paymentMethod,
      payment_details: paymentDetails,
      status: 'pending'
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};
