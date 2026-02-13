-- Creator Subscription System for Female Creators
-- Platform takes 10% commission, creator gets 90%

-- Creator Profiles Table
CREATE TABLE IF NOT EXISTS creator_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  bio TEXT,
  profile_image_url TEXT,
  subscription_price_inr INTEGER NOT NULL DEFAULT 100, -- Price in INR
  is_active BOOLEAN DEFAULT true,
  total_subscribers INTEGER DEFAULT 0,
  total_earnings_inr INTEGER DEFAULT 0, -- Total earnings in INR (after commission)
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id)
);

-- Creator Subscriptions Table
CREATE TABLE IF NOT EXISTS creator_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscriber_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  creator_id UUID NOT NULL REFERENCES creator_profiles(id) ON DELETE CASCADE,
  subscription_price_inr INTEGER NOT NULL, -- Price paid at time of subscription
  platform_commission_inr INTEGER NOT NULL, -- 10% commission
  creator_earnings_inr INTEGER NOT NULL, -- 90% to creator
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled')),
  starts_at TIMESTAMPTZ DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(subscriber_id, creator_id, starts_at)
);

-- Creator Transactions Table
CREATE TABLE IF NOT EXISTS creator_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscription_id UUID NOT NULL REFERENCES creator_subscriptions(id) ON DELETE CASCADE,
  subscriber_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  creator_id UUID NOT NULL REFERENCES creator_profiles(id) ON DELETE CASCADE,
  amount_inr INTEGER NOT NULL, -- Total amount paid
  platform_commission_inr INTEGER NOT NULL, -- 10% commission
  creator_earnings_inr INTEGER NOT NULL, -- 90% to creator
  transaction_type TEXT NOT NULL DEFAULT 'subscription' CHECK (transaction_type IN ('subscription', 'renewal', 'refund')),
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
  payment_method TEXT,
  payment_reference TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Creator Payout Requests Table
CREATE TABLE IF NOT EXISTS creator_payout_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID NOT NULL REFERENCES creator_profiles(id) ON DELETE CASCADE,
  amount_inr INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'rejected')),
  bank_details JSONB, -- Store encrypted bank details
  admin_notes TEXT,
  requested_at TIMESTAMPTZ DEFAULT now(),
  processed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_creator_profiles_user_id ON creator_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_creator_profiles_active ON creator_profiles(is_active) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_creator_subscriptions_subscriber ON creator_subscriptions(subscriber_id);
CREATE INDEX IF NOT EXISTS idx_creator_subscriptions_creator ON creator_subscriptions(creator_id);
CREATE INDEX IF NOT EXISTS idx_creator_subscriptions_status ON creator_subscriptions(status);
CREATE INDEX IF NOT EXISTS idx_creator_transactions_creator ON creator_transactions(creator_id);
CREATE INDEX IF NOT EXISTS idx_creator_transactions_subscriber ON creator_transactions(subscriber_id);
CREATE INDEX IF NOT EXISTS idx_creator_payout_requests_creator ON creator_payout_requests(creator_id);
CREATE INDEX IF NOT EXISTS idx_creator_payout_requests_status ON creator_payout_requests(status);

-- Row Level Security Policies

-- Creator Profiles: Public read, creator write
ALTER TABLE creator_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active creator profiles"
  ON creator_profiles FOR SELECT
  USING (is_active = true);

CREATE POLICY "Users can create their own creator profile"
  ON creator_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update their own profile"
  ON creator_profiles FOR UPDATE
  USING (auth.uid() = user_id);

-- Creator Subscriptions: Users see their own, creators see their subscribers
ALTER TABLE creator_subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own subscriptions"
  ON creator_subscriptions FOR SELECT
  USING (auth.uid() = subscriber_id);

CREATE POLICY "Creators can view their subscribers"
  ON creator_subscriptions FOR SELECT
  USING (
    creator_id IN (
      SELECT id FROM creator_profiles WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create subscriptions"
  ON creator_subscriptions FOR INSERT
  WITH CHECK (auth.uid() = subscriber_id);

-- Creator Transactions: Users see purchases, creators see earnings
ALTER TABLE creator_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own transactions"
  ON creator_transactions FOR SELECT
  USING (auth.uid() = subscriber_id);

CREATE POLICY "Creators can view their earnings transactions"
  ON creator_transactions FOR SELECT
  USING (
    creator_id IN (
      SELECT id FROM creator_profiles WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "System can insert transactions"
  ON creator_transactions FOR INSERT
  WITH CHECK (true);

-- Creator Payout Requests: Creators see their own
ALTER TABLE creator_payout_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators can view their own payout requests"
  ON creator_payout_requests FOR SELECT
  USING (
    creator_id IN (
      SELECT id FROM creator_profiles WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Creators can create payout requests"
  ON creator_payout_requests FOR INSERT
  WITH CHECK (
    creator_id IN (
      SELECT id FROM creator_profiles WHERE user_id = auth.uid()
    )
  );

-- Function to calculate commission (10% platform, 90% creator)
CREATE OR REPLACE FUNCTION calculate_commission(amount_inr INTEGER)
RETURNS TABLE(platform_commission INTEGER, creator_earnings INTEGER) AS $$
BEGIN
  RETURN QUERY SELECT 
    (amount_inr * 10 / 100)::INTEGER AS platform_commission,
    (amount_inr * 90 / 100)::INTEGER AS creator_earnings;
END;
$$ LANGUAGE plpgsql;

-- Function to update creator stats when subscription is created
CREATE OR REPLACE FUNCTION update_creator_stats()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' AND NEW.status = 'active' THEN
    UPDATE creator_profiles
    SET 
      total_subscribers = total_subscribers + 1,
      total_earnings_inr = total_earnings_inr + NEW.creator_earnings_inr,
      updated_at = now()
    WHERE id = NEW.creator_id;
  ELSIF TG_OP = 'UPDATE' AND OLD.status = 'active' AND NEW.status != 'active' THEN
    UPDATE creator_profiles
    SET 
      total_subscribers = GREATEST(total_subscribers - 1, 0),
      updated_at = now()
    WHERE id = NEW.creator_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update creator stats
CREATE TRIGGER update_creator_stats_trigger
AFTER INSERT OR UPDATE ON creator_subscriptions
FOR EACH ROW
EXECUTE FUNCTION update_creator_stats();

-- Function to check if user has active subscription to creator
CREATE OR REPLACE FUNCTION has_active_subscription(p_subscriber_id UUID, p_creator_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM creator_subscriptions
    WHERE subscriber_id = p_subscriber_id
    AND creator_id = p_creator_id
    AND status = 'active'
    AND expires_at > now()
  );
END;
$$ LANGUAGE plpgsql;

-- Comments for documentation
COMMENT ON TABLE creator_profiles IS 'Female creator profiles with subscription pricing';
COMMENT ON TABLE creator_subscriptions IS 'User subscriptions to creators with commission tracking';
COMMENT ON TABLE creator_transactions IS 'All payment transactions with 10% platform commission';
COMMENT ON TABLE creator_payout_requests IS 'Creator payout requests for earnings withdrawal';
COMMENT ON FUNCTION calculate_commission IS 'Calculate 10% platform commission and 90% creator earnings';
COMMENT ON FUNCTION has_active_subscription IS 'Check if user has active subscription to a creator';