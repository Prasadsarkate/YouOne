import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { updateProfileMatchingPreferences } from '@/db/api';
import { useAuth } from '@/contexts/AuthContext';

export interface MatchingPreferences {
  interests: string[];
  language: string;
}

interface MatchingContextType {
  preferences: MatchingPreferences;
  setPreferences: (preferences: MatchingPreferences) => void;
  updateInterests: (interests: string[]) => void;
  updateLanguage: (language: string) => void;
  syncWithProfile: (userId: string) => Promise<void>;
}

const MatchingContext = createContext<MatchingContextType | undefined>(undefined);

const STORAGE_KEY = 'randomchat_matching_preferences';

export const MatchingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user, profile } = useAuth(); // Use AuthContext directly instead of supabase

  const [preferences, setPreferencesState] = useState<MatchingPreferences>(() => {
    // Load from localStorage
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse matching preferences:', e);
      }
    }
    return {
      interests: [],
      language: 'en',
    };
  });

  // Save to localStorage whenever preferences change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  }, [preferences]);

  const setPreferences = async (newPreferences: MatchingPreferences) => {
    setPreferencesState(newPreferences);

    // If user is logged in, sync with database
    if (user && profile) {
      try {
        await updateProfileMatchingPreferences(
          user.id,
          newPreferences.interests,
          newPreferences.language
        );
      } catch (error) {
        console.error('Failed to sync preferences with database:', error);
      }
    }
  };

  const updateInterests = async (interests: string[]) => {
    const newPreferences = { ...preferences, interests };
    await setPreferences(newPreferences);
  };

  const updateLanguage = async (language: string) => {
    const newPreferences = { ...preferences, language };
    await setPreferences(newPreferences);
  };

  const syncWithProfile = async (userId: string) => {
    // Since we have the profile in AuthContext, we can just use that
    if (profile) {
      setPreferencesState({
        interests: Array.isArray(profile.interests) ? profile.interests : [],
        language: typeof profile.language === 'string' ? profile.language : 'en',
      });
    }
  };

  return (
    <MatchingContext.Provider
      value={{
        preferences,
        setPreferences,
        updateInterests,
        updateLanguage,
        syncWithProfile,
      }}
    >
      {children}
    </MatchingContext.Provider>
  );
};

export const useMatching = () => {
  const context = useContext(MatchingContext);
  if (!context) {
    throw new Error('useMatching must be used within a MatchingProvider');
  }
  return context;
};
