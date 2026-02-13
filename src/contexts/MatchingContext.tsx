import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { updateProfileMatchingPreferences } from '@/db/api';
import { supabase } from '@/db/supabase';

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
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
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
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('interests, language')
        .eq('id', userId)
        .maybeSingle();
      
      if (error) throw error;
      
      if (data) {
        const profileData = data as { interests: string[] | null; language: string | null };
        setPreferencesState({
          interests: Array.isArray(profileData.interests) ? profileData.interests : [],
          language: typeof profileData.language === 'string' ? profileData.language : 'en',
        });
      }
    } catch (error) {
      console.error('Failed to sync with profile:', error);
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
