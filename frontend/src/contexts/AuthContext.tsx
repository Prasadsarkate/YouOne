import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import api from '@/lib/api-client';
import type { User, Profile } from '@/types';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUpWithEmail: (email: string, password: string, nickname: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing token on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const response = await api.get('/auth/me.php');
      const userData = response.data.user;
      setUser(userData);
      // For now, map user data to profile as well, or fetch distinct profile if needed
      setProfile({
        id: userData.id,
        email: userData.email,
        nickname: userData.username,
        avatar_url: null, // Update if API returns this
        interests: [],
        language: 'en', // Default
        account_type: 'free',
        is_premium: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        role: userData.role || 'user'
      });
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('auth_token');
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    try {
      const response = await api.post('/auth/login.php', { email, password });
      const { token, user: userData } = response.data;

      localStorage.setItem('auth_token', token);
      setUser(userData);
      await checkAuth(); // Refresh full profile data

      return { error: null };
    } catch (error: any) {
      return { error: error.response?.data?.error ? new Error(error.response.data.error) : new Error('Login failed') };
    }
  };

  const signUpWithEmail = async (email: string, password: string, nickname: string) => {
    try {
      const response = await api.post('/auth/register.php', {
        email,
        password,
        username: nickname // Mapping nickname to username for PHP API
      });
      const { token, user: userData } = response.data;

      localStorage.setItem('auth_token', token);
      setUser(userData);
      await checkAuth();

      return { error: null };
    } catch (error: any) {
      return { error: error.response?.data?.error ? new Error(error.response.data.error) : new Error('Registration failed') };
    }
  };

  const signOut = async () => {
    localStorage.removeItem('auth_token');
    setUser(null);
    setProfile(null);
  };

  const refreshProfile = async () => {
    await checkAuth();
  };

  return (
    <AuthContext.Provider value={{
      user,
      profile,
      loading,
      signInWithEmail,
      signUpWithEmail,
      signOut,
      refreshProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
