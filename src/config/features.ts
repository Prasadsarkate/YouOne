/**
 * Feature Flags Configuration
 * 
 * Control which features are enabled/disabled in the application
 */

export const FEATURE_FLAGS = {
  // Premium Features
  PREMIUM_FEATURES_ENABLED: false, // Set to true to enable premium upgrades
  PREMIUM_GENDER_FILTER: false,    // Set to true to enable premium gender filtering
  PREMIUM_PAYMENTS: false,          // Set to true to enable payment processing
  
  // Creator Subscription Features
  CREATOR_SUBSCRIPTIONS_ENABLED: false, // Set to true to enable creator subscriptions
  CREATOR_PAYMENTS_ENABLED: false,      // Set to true to enable creator payment processing
  CREATOR_DASHBOARD_ENABLED: false,     // Set to true to enable creator dashboard
  
  // Future Features
  GROUP_CHAT_ENABLED: true,         // Group chat is available
  MATCHING_PREFERENCES: true,       // Interest and language matching
} as const;

export type FeatureFlag = keyof typeof FEATURE_FLAGS;

/**
 * Check if a feature is enabled
 */
export const isFeatureEnabled = (flag: FeatureFlag): boolean => {
  return FEATURE_FLAGS[flag];
};

/**
 * Get feature status message
 */
export const getFeatureStatusMessage = (flag: FeatureFlag): string => {
  if (isFeatureEnabled(flag)) {
    return 'Available';
  }
  return 'Coming Soon';
};
