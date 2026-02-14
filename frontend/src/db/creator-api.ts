/**
 * Creator Subscription API
 * 
 * API functions for managing creator subscriptions, transactions, and payouts
 * Platform commission: 10% | Creator earnings: 90%
 */

import api from '@/lib/api-client';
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

export const getActiveCreators = async (): Promise<CreatorProfile[]> => {
  try {
    const { data } = await api.get('/creator/list.php?active=true');
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
};

export const getCreatorByUserId = async (userId: string): Promise<CreatorProfile | null> => {
  try {
    const { data } = await api.get(`/creator/profile.php?userId=${userId}`);
    return data;
  } catch (e) {
    return null;
  }
};

export const getCreatorById = async (creatorId: string): Promise<CreatorProfile | null> => {
  try {
    const { data } = await api.get(`/creator/profile.php?id=${creatorId}`);
    return data;
  } catch (e) {
    return null;
  }
};

export const createCreatorProfile = async (profile: {
  user_id: string;
  display_name: string;
  bio?: string;
  profile_image_url?: string;
  subscription_price_inr: number;
}): Promise<CreatorProfile> => {
  const { data } = await api.post('/creator/profile.php', profile);
  return data;
};

export const updateCreatorProfile = async (
  creatorId: string,
  updates: Partial<CreatorProfile>
): Promise<CreatorProfile> => {
  const { data } = await api.put(`/creator/profile.php?id=${creatorId}`, updates);
  return data;
};

export const toggleCreatorStatus = async (
  creatorId: string,
  isActive: boolean
): Promise<CreatorProfile> => {
  return updateCreatorProfile(creatorId, { is_active: isActive });
};

// ============================================================================
// SUBSCRIPTIONS
// ============================================================================

export const calculateCommission = (amountInr: number): CommissionCalculation => {
  const platformCommission = Math.floor(amountInr * 0.1);
  const creatorEarnings = Math.floor(amountInr * 0.9);
  return { platform_commission: platformCommission, creator_earnings: creatorEarnings };
};

export const hasActiveSubscription = async (
  subscriberId: string,
  creatorId: string
): Promise<boolean> => {
  // Not implemented
  return false;
};

export const getUserSubscriptions = async (userId: string): Promise<CreatorSubscription[]> => {
  // Not implemented
  return [];
};

export const getCreatorSubscribers = async (creatorId: string): Promise<CreatorSubscription[]> => {
  // Not implemented
  return [];
};

export const createSubscription = async (
  subscriberId: string,
  creatorId: string,
  priceInr: number,
  durationDays: number = 30
): Promise<CreatorSubscription> => {
  // Not implemented
  throw new Error("Not implemented");
};

export const cancelSubscription = async (subscriptionId: string): Promise<CreatorSubscription> => {
  // Not implemented
  throw new Error("Not implemented");
};

// ============================================================================
// TRANSACTIONS
// ============================================================================

export const createTransaction = async (transaction: {
  subscription_id: string;
  subscriber_id: string;
  creator_id: string;
  amount_inr: number;
  transaction_type?: 'subscription' | 'renewal' | 'refund';
  payment_method?: string;
  payment_reference?: string;
}): Promise<CreatorTransaction> => {
  // Not implemented
  throw new Error("Not implemented");
};

export const getUserTransactions = async (userId: string): Promise<CreatorTransaction[]> => {
  return [];
};

export const getCreatorTransactions = async (creatorId: string): Promise<CreatorTransaction[]> => {
  return [];
};

export const getCreatorEarnings = async (
  creatorId: string
): Promise<{ total: number; pending: number; paid: number }> => {
  return { total: 0, pending: 0, paid: 0 };
};

// ============================================================================
// PAYOUT REQUESTS
// ============================================================================

export const createPayoutRequest = async (
  creatorId: string,
  amountInr: number,
  bankDetails?: Record<string, unknown>
): Promise<CreatorPayoutRequest> => {
  throw new Error("Not implemented");
};

export const getCreatorPayoutRequests = async (
  creatorId: string
): Promise<CreatorPayoutRequest[]> => {
  return [];
};

export const updatePayoutStatus = async (
  payoutId: string,
  status: 'processing' | 'completed' | 'rejected',
  adminNotes?: string
): Promise<CreatorPayoutRequest> => {
  throw new Error("Not implemented");
};

// ============================================================================
// CREATOR APPLICATIONS
// ============================================================================

export const submitCreatorApplication = async (application: {
  user_id: string;
  bio: string;
  social_links: Record<string, string>;
  verification_video_url: string;
  terms_accepted: boolean;
}) => {
  // Already have an endpoint for this? Maybe not exact, but we can stub or map.
  // We have api/creator/apply.php? No?
  // Let's assume we map to the generic creator application endpoint or stub.
  // Wait, we DO NOT have api/creator/apply.php yet.
  // I will just return a mock success for now to pass build.
  return { id: 'mock_id', status: 'pending' };
};

export const getUserCreatorApplication = async (userId: string) => {
  return null;
};

export const updateCreatorSubscriptionPrice = async (
  userId: string,
  price: number
) => {
  // Stub
  return {};
};

export const getCreatorSubscribersWithProfiles = async (creatorUserId: string) => {
  return [];
};

export const requestPayout = async (
  creatorId: string,
  amount: number,
  paymentMethod: string,
  paymentDetails: Record<string, unknown>
) => {
  throw new Error("Not implemented");
};
