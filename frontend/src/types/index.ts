export interface Option {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  withCount?: boolean;
}

export type UserRole = 'user' | 'creator' | 'admin';

export interface User {
  id: string;
  email?: string;
  username?: string;
  role?: UserRole;
  api_token?: string;
}

export interface Profile {
  id: string;
  email: string | null;
  nickname: string | null;
  avatar_url: string | null;
  interests: string[];
  language: string;
  account_type: string;
  is_premium: boolean;
  created_at: string;
  updated_at: string;
  role: UserRole;
}

// Creator Subscription Types
export interface CreatorProfile {
  id: string;
  user_id: string;
  display_name: string;
  bio: string | null;
  profile_image_url: string | null;
  subscription_price_inr: number;
  is_active: boolean;
  total_subscribers: number;
  total_earnings_inr: number;
  created_at: string;
  updated_at: string;
}

export interface CreatorSubscription {
  id: string;
  subscriber_id: string;
  creator_id: string;
  subscription_price_inr: number;
  platform_commission_inr: number;
  creator_earnings_inr: number;
  status: 'active' | 'expired' | 'cancelled';
  starts_at: string;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface CreatorTransaction {
  id: string;
  subscription_id: string;
  subscriber_id: string;
  creator_id: string;
  amount_inr: number;
  platform_commission_inr: number;
  creator_earnings_inr: number;
  transaction_type: 'subscription' | 'renewal' | 'refund';
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
  payment_method: string | null;
  payment_reference: string | null;
  created_at: string;
}

export interface CreatorPayoutRequest {
  id: string;
  creator_id: string;
  amount_inr: number;
  status: 'pending' | 'processing' | 'completed' | 'rejected';
  bank_details: Record<string, unknown> | null;
  admin_notes: string | null;
  requested_at: string;
  processed_at: string | null;
  created_at: string;
}

export interface CommissionCalculation {
  platform_commission: number;
  creator_earnings: number;
}
