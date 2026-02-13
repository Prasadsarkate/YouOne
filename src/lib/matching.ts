/**
 * Matching Algorithm Utilities
 * 
 * These functions help prioritize user connections based on:
 * - Shared interests (up to 60 points)
 * - Language preference (40 points)
 * - Gender preference (premium feature)
 * 
 * HOW IT WORKS:
 * 
 * 1. Users set their interests (e.g., Gaming, Music, Sports) and language on the homepage
 * 2. When searching for a match, the algorithm calculates a compatibility score (0-100)
 * 3. Users with higher scores are prioritized in the matching queue
 * 4. When connected, users see their match quality and shared interests
 * 
 * SCORING SYSTEM:
 * - Same language: +40 points (most important for communication)
 * - Each shared interest: +10 points (max 6 interests = 60 points)
 * - Total possible score: 100 points
 * 
 * MATCH QUALITY LEVELS:
 * - 80-100: Perfect Match 🔥 (same language + 4+ shared interests)
 * - 60-79: Great Match ⭐ (same language + 2-3 shared interests)
 * - 40-59: Good Match 👍 (same language OR 4+ shared interests)
 * - 20-39: Fair Match 👌 (1-2 shared interests)
 * - 0-19: Random Match 🎲 (no common preferences)
 * 
 * IMPLEMENTATION:
 * - Preferences stored in localStorage for guests
 * - Synced to database for logged-in users
 * - Real-time matching uses these preferences to find best matches
 */

export interface UserMatchingProfile {
  interests: string[];
  language: string;
  gender?: 'male' | 'female';
}

/**
 * Calculate matching score between two users
 * Score ranges from 0 to 100
 * 
 * Scoring breakdown:
 * - Language match: 40 points
 * - Interest overlap: up to 60 points (10 points per shared interest, max 6)
 */
export function calculateMatchScore(
  user1: UserMatchingProfile,
  user2: UserMatchingProfile
): number {
  let score = 0;

  // Language matching (40 points)
  if (user1.language === user2.language) {
    score += 40;
  }

  // Interest matching (up to 60 points)
  const sharedInterests = user1.interests.filter(interest =>
    user2.interests.some(i => i.toLowerCase() === interest.toLowerCase())
  );
  
  // Award 10 points per shared interest, max 6 interests (60 points)
  score += Math.min(sharedInterests.length * 10, 60);

  return score;
}

/**
 * Check if two users are compatible based on gender preference
 */
export function isGenderCompatible(
  userGender: 'male' | 'female' | undefined,
  userPreference: 'male' | 'female' | 'both',
  partnerGender: 'male' | 'female' | undefined,
  partnerPreference: 'male' | 'female' | 'both'
): boolean {
  // If either user doesn't have gender set, allow match
  if (!userGender || !partnerGender) {
    return true;
  }

  // Check if user's preference matches partner's gender
  const userMatch = userPreference === 'both' || userPreference === partnerGender;
  
  // Check if partner's preference matches user's gender
  const partnerMatch = partnerPreference === 'both' || partnerPreference === userGender;

  return userMatch && partnerMatch;
}

/**
 * Sort potential matches by compatibility score
 */
export function sortMatchesByScore(
  currentUser: UserMatchingProfile,
  potentialMatches: (UserMatchingProfile & { id: string })[]
): (UserMatchingProfile & { id: string; score: number })[] {
  return potentialMatches
    .map(match => ({
      ...match,
      score: calculateMatchScore(currentUser, match),
    }))
    .sort((a, b) => b.score - a.score);
}

/**
 * Get match quality description based on score
 */
export function getMatchQuality(score: number): {
  label: string;
  color: string;
  emoji: string;
} {
  if (score >= 80) {
    return { label: 'Perfect Match', color: 'text-green-500', emoji: '🔥' };
  } else if (score >= 60) {
    return { label: 'Great Match', color: 'text-blue-500', emoji: '⭐' };
  } else if (score >= 40) {
    return { label: 'Good Match', color: 'text-yellow-500', emoji: '👍' };
  } else if (score >= 20) {
    return { label: 'Fair Match', color: 'text-orange-500', emoji: '👌' };
  } else {
    return { label: 'Random Match', color: 'text-gray-500', emoji: '🎲' };
  }
}

/**
 * Get shared interests between two users
 */
export function getSharedInterests(
  interests1: string[],
  interests2: string[]
): string[] {
  return interests1.filter(interest =>
    interests2.some(i => i.toLowerCase() === interest.toLowerCase())
  );
}

/**
 * Format language code to display name
 */
export function getLanguageName(code: string): string {
  const languages: Record<string, string> = {
    en: 'English',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    it: 'Italian',
    pt: 'Portuguese',
    ru: 'Russian',
    zh: 'Chinese',
    ja: 'Japanese',
    ko: 'Korean',
    ar: 'Arabic',
    hi: 'Hindi',
    tr: 'Turkish',
    nl: 'Dutch',
    pl: 'Polish',
  };
  
  return languages[code] || code.toUpperCase();
}
