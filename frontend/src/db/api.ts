import { chatApi, userApi } from '@/lib/api-client';

// Join waiting room for matchmaking
export const joinWaitingRoom = async (peerId: string) => {
  return await chatApi.joinWaitingRoom(peerId);
};

// Find a partner from waiting room
export const findPartner = async (myPeerId: string) => {
  // In the new PHP backend, we use polling or specific match endpoint
  const response = await chatApi.pollPartner(myPeerId);
  if (response.status === 'matched') {
    return {
      peer_id: response.partner.peer_id,
      interests: response.partner.interests
    };
  }
  return null;
};

// Mark user as connected
export const markAsConnected = async (peerId: string) => {
  await chatApi.updateStatus(peerId, 'connect');
};

// Mark user as disconnected (back to waiting)
export const markAsDisconnected = async (peerId: string) => {
  await chatApi.updateStatus(peerId, 'disconnect');
};

// Leave waiting room
export const leaveWaitingRoom = async (peerId: string) => {
  await chatApi.leaveWaitingRoom(peerId);
};

// Update heartbeat to show still active
export const updateHeartbeat = async (peerId: string) => {
  // In our poll endpoint we update heartbeat, but we can also have a specific call if needed.
  // For now, polling serves as heartbeat in this simple architecture.
  await chatApi.pollPartner(peerId);
};

// User Management Functions

export interface User {
  id: string;
  name: string; // mapped from full_name or username
  email?: string;
  avatar_url?: string;
  account_type: 'user' | 'creator';
  is_premium: boolean;
  interests?: string[];
  gender?: string;
  language?: string;
}

// Update profile interests and language
export const updateProfileMatchingPreferences = async (
  userId: string,
  interests: string[],
  language: string
) => {
  return await userApi.updateProfile({ interests, language });
};

// Get user by ID (Using current profile endpoint for now)
export const getUserById = async (userId: string) => {
  // This might need a specific endpoint if we need OTHER users, but for now mostly for self.
  // If we need other users, we should add api/user/get.php?id=...
  // For now, returning null or implementing if needed.
  // Since we mostly use this for "Me", let's use getProfile() if the ID matches current user, 
  // but strictly speaking getUserById implies any user.
  // For the purpose of this refactor, we focus on the Chat/Profile flows which use `updateProfileMatchingPreferences`
  // and `getProfile`.
  return null;
};
