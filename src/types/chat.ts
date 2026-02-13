export interface Message {
  id: string;
  sender: string; // Can be 'me', 'remote', or peer ID
  text: string;
  timestamp: number;
  senderName?: string;
  senderGender?: 'male' | 'female';
  action?: string; // For GIF-like actions: 'kiss', 'love', 'hug', 'wave', etc.
}

export interface Participant {
  peerId: string;
  stream: MediaStream | null;
  dataConn: any | null;
  name?: string;
  gender?: 'male' | 'female';
}

export interface UserProfile {
  name: string;
  gender: 'male' | 'female';
}
