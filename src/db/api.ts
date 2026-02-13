import { supabase } from './supabase';

// Join waiting room for matchmaking
export const joinWaitingRoom = async (peerId: string) => {
  // First, cleanup stale entries
  await supabase.rpc('cleanup_stale_waiting_room');
  
  // Remove any existing entry for this peer
  await supabase.from('waiting_room').delete().eq('peer_id', peerId);
  
  // Add to waiting room (not connected yet)
  const { data, error } = await supabase
    .from('waiting_room')
    .insert({ peer_id: peerId, is_connected: false })
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// Find a partner from waiting room (only unconnected users)
export const findPartner = async (myPeerId: string) => {
  // Cleanup stale entries first
  await supabase.rpc('cleanup_stale_waiting_room');
  
  // Find someone else in the waiting room who is NOT connected (not me)
  const { data, error } = await supabase
    .from('waiting_room')
    .select('*')
    .neq('peer_id', myPeerId)
    .eq('is_connected', false)  // Only find users who are not already connected
    .order('created_at', { ascending: true })
    .limit(1)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Mark user as connected
export const markAsConnected = async (peerId: string) => {
  const { error } = await supabase
    .from('waiting_room')
    .update({ is_connected: true, last_heartbeat: new Date().toISOString() })
    .eq('peer_id', peerId);
  
  if (error) throw error;
};

// Mark user as disconnected (back to waiting)
export const markAsDisconnected = async (peerId: string) => {
  const { error } = await supabase
    .from('waiting_room')
    .update({ is_connected: false, last_heartbeat: new Date().toISOString() })
    .eq('peer_id', peerId);
  
  if (error) throw error;
};

// Leave waiting room
export const leaveWaitingRoom = async (peerId: string) => {
  const { error } = await supabase
    .from('waiting_room')
    .delete()
    .eq('peer_id', peerId);
  
  if (error) throw error;
};

// Update heartbeat to show still active
export const updateHeartbeat = async (peerId: string) => {
  const { error } = await supabase
    .from('waiting_room')
    .update({ last_heartbeat: new Date().toISOString() })
    .eq('peer_id', peerId);
  
  if (error) throw error;
};

// Get count of users in waiting room
export const getWaitingCount = async () => {
  await supabase.rpc('cleanup_stale_waiting_room');
  
  const { count, error } = await supabase
    .from('waiting_room')
    .select('*', { count: 'exact', head: true });
  
  if (error) throw error;
  return count || 0;
};

// User Management Functions

export interface User {
  id: string;
  name: string;
  email?: string;
  avatar_url?: string;
  account_type: 'user' | 'creator';
  is_premium: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserPreferences {
  id: string;
  user_id: string;
  theme: string;
  language: string;
  notifications_enabled: boolean;
}

// Create or update user profile
export const upsertUser = async (userData: Partial<User> & { name: string }) => {
  const { data, error } = await supabase
    .from('users')
    .upsert(userData, { onConflict: 'email' })
    .select()
    .single();
  
  if (error) throw error;
  return data as User;
};

// Get user by ID
export const getUserById = async (userId: string) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) throw error;
  return data as User;
};

// Get user by email
export const getUserByEmail = async (email: string) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .maybeSingle();
  
  return data as User | null;
};

// Update user profile
export const updateUser = async (userId: string, updates: Partial<User>) => {
  const { data, error } = await supabase
    .from('users')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
    .single();
  
  if (error) throw error;
  return data as User;
};

// Get or create user preferences
export const getUserPreferences = async (userId: string) => {
  const { data, error } = await supabase
    .from('user_preferences')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  
  if (error) throw error;
  
  // Create default preferences if not exists
  if (!data) {
    const { data: newPrefs, error: insertError } = await supabase
      .from('user_preferences')
      .insert({ user_id: userId })
      .select()
      .single();
    
    if (insertError) throw insertError;
    return newPrefs as UserPreferences;
  }
  
  return data as UserPreferences;
};

// Update user preferences
export const updateUserPreferences = async (
  userId: string,
  preferences: Partial<UserPreferences>
) => {
  const { data, error } = await supabase
    .from('user_preferences')
    .update(preferences)
    .eq('user_id', userId)
    .select()
    .single();
  
  if (error) throw error;
  return data as UserPreferences;
};

// Update profile interests and language
export const updateProfileMatchingPreferences = async (
  userId: string,
  interests: string[],
  language: string
) => {
  const { data, error } = await supabase
    .from('profiles')
    .update({ interests, language })
    .eq('id', userId)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Get profiles with matching preferences for matchmaking
export const findMatchingProfiles = async (
  interests: string[],
  language: string,
  limit: number = 10
) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, nickname, interests, language')
    .eq('language', language)
    .limit(limit);
  
  if (error) throw error;
  return data || [];
};
