import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, getUserById, upsertUser } from '@/db/api';

interface UserContextType {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  updateUserProfile: (updates: Partial<User>) => Promise<void>;
  isProfileComplete: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage
    const loadUser = () => {
      try {
        const storedUser = localStorage.getItem('randomchat_user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Error loading user:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const updateUserProfile = async (updates: Partial<User>) => {
    if (!user) return;

    try {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('randomchat_user', JSON.stringify(updatedUser));
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  };

  const isProfileComplete = user !== null && user.name.trim().length > 0;

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        setUser: (newUser) => {
          setUser(newUser);
          if (newUser) {
            localStorage.setItem('randomchat_user', JSON.stringify(newUser));
          } else {
            localStorage.removeItem('randomchat_user');
          }
        },
        updateUserProfile,
        isProfileComplete,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
