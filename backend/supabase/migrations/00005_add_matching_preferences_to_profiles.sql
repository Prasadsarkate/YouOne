-- Add interests and language columns to profiles table
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS interests TEXT[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS language TEXT DEFAULT 'en';

-- Add index for faster matching queries
CREATE INDEX IF NOT EXISTS idx_profiles_language ON profiles(language);
CREATE INDEX IF NOT EXISTS idx_profiles_interests ON profiles USING GIN(interests);

-- Add comment for documentation
COMMENT ON COLUMN profiles.interests IS 'Array of user interests for matching algorithm (e.g., Gaming, Music, Sports)';
COMMENT ON COLUMN profiles.language IS 'User preferred language code (e.g., en, es, fr)';
