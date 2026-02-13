import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface SessionTimerContextType {
  timeRemaining: number; // seconds
  matchCount: number;
  isExpired: boolean;
  startSession: () => void;
  incrementMatchCount: () => void;
  resetSession: () => void;
  formatTime: () => string;
}

const SessionTimerContext = createContext<SessionTimerContextType | undefined>(undefined);

const SESSION_DURATION = 20 * 60; // 20 minutes in seconds
const MAX_MATCHES = 7; // Maximum matches before requiring login
const STORAGE_KEY = 'randomchat_session';

interface SessionData {
  startTime: number;
  matchCount: number;
  isActive: boolean;
}

export const SessionTimerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [timeRemaining, setTimeRemaining] = useState<number>(SESSION_DURATION);
  const [matchCount, setMatchCount] = useState<number>(0);
  const [isExpired, setIsExpired] = useState<boolean>(false);
  const [sessionStartTime, setSessionStartTime] = useState<number | null>(null);

  // Load session from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const data: SessionData = JSON.parse(stored);
        if (data.isActive) {
          const elapsed = Math.floor((Date.now() - data.startTime) / 1000);
          const remaining = Math.max(0, SESSION_DURATION - elapsed);
          
          setSessionStartTime(data.startTime);
          setTimeRemaining(remaining);
          setMatchCount(data.matchCount);
          
          // Check if already expired
          if (remaining === 0 || data.matchCount >= MAX_MATCHES) {
            setIsExpired(true);
          }
        }
      } catch (e) {
        console.error('Failed to parse session data:', e);
      }
    }
  }, []);

  // Timer countdown
  useEffect(() => {
    if (sessionStartTime && timeRemaining > 0 && !isExpired) {
      const interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - sessionStartTime) / 1000);
        const remaining = Math.max(0, SESSION_DURATION - elapsed);
        
        setTimeRemaining(remaining);
        
        if (remaining === 0) {
          setIsExpired(true);
          clearInterval(interval);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [sessionStartTime, timeRemaining, isExpired]);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (sessionStartTime) {
      const data: SessionData = {
        startTime: sessionStartTime,
        matchCount,
        isActive: !isExpired,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [sessionStartTime, matchCount, isExpired]);

  // Check match count expiry
  useEffect(() => {
    if (matchCount >= MAX_MATCHES) {
      setIsExpired(true);
    }
  }, [matchCount]);

  const startSession = () => {
    const now = Date.now();
    setSessionStartTime(now);
    setTimeRemaining(SESSION_DURATION);
    setMatchCount(0);
    setIsExpired(false);
  };

  const incrementMatchCount = () => {
    setMatchCount(prev => prev + 1);
  };

  const resetSession = () => {
    setSessionStartTime(null);
    setTimeRemaining(SESSION_DURATION);
    setMatchCount(0);
    setIsExpired(false);
    localStorage.removeItem(STORAGE_KEY);
  };

  const formatTime = (): string => {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <SessionTimerContext.Provider
      value={{
        timeRemaining,
        matchCount,
        isExpired,
        startSession,
        incrementMatchCount,
        resetSession,
        formatTime,
      }}
    >
      {children}
    </SessionTimerContext.Provider>
  );
};

export const useSessionTimer = () => {
  const context = useContext(SessionTimerContext);
  if (!context) {
    throw new Error('useSessionTimer must be used within a SessionTimerProvider');
  }
  return context;
};

export { SESSION_DURATION, MAX_MATCHES };
