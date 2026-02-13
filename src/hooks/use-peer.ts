import { useEffect, useRef, useState, useCallback } from 'react';
import Peer, { MediaConnection, DataConnection } from 'peerjs';
import { joinWaitingRoom, findPartner, leaveWaitingRoom, updateHeartbeat, markAsConnected, markAsDisconnected } from '@/db/api';
import type { Message } from '@/types/chat';

export const usePeer = () => {
  const [peerId, setPeerId] = useState<string>('');
  const [remotePeerId, setRemotePeerId] = useState<string>('');
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const peerRef = useRef<Peer | null>(null);
  const callRef = useRef<MediaConnection | null>(null);
  const dataConnRef = useRef<DataConnection | null>(null);
  const searchIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const heartbeatIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isConnectedRef = useRef<boolean>(false);

  // Initialize Media Stream
  const initMedia = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      setLocalStream(stream);
      return stream;
    } catch (err) {
      setError('Could not access camera or microphone');
      console.error('Media error:', err);
      return null;
    }
  }, []);

  // Initialize Peer
  useEffect(() => {
    const peer = new Peer();
    peerRef.current = peer;

    peer.on('open', (id) => {
      setPeerId(id);
    });

    peer.on('call', async (call) => {
      // CRITICAL: Reject incoming calls if already connected (prevent 3-way connections)
      if (isConnectedRef.current || callRef.current) {
        console.log('Rejecting incoming call from', call.peer, '- already connected');
        call.close();
        return;
      }

      console.log('Accepting incoming call from', call.peer);
      let stream = localStream;
      if (!stream) {
        stream = await initMedia();
      }
      if (stream) {
        call.answer(stream);
        setupCallListeners(call);
      }
    });

    peer.on('connection', (conn) => {
      // CRITICAL: Reject incoming data connections if already connected
      if (isConnectedRef.current || dataConnRef.current) {
        console.log('Rejecting incoming data connection from', conn.peer, '- already connected');
        conn.close();
        return;
      }

      console.log('Accepting incoming data connection from', conn.peer);
      setupDataListeners(conn);
    });

    peer.on('error', (err) => {
      setError(err.message);
      setIsSearching(false);
    });

    return () => {
      if (searchIntervalRef.current) {
        clearInterval(searchIntervalRef.current);
      }
      if (heartbeatIntervalRef.current) {
        clearInterval(heartbeatIntervalRef.current);
      }
      peer.destroy();
    };
  }, [localStream, initMedia]);

  const setupCallListeners = (call: MediaConnection) => {
    callRef.current = call;
    call.on('stream', (stream) => {
      setRemoteStream(stream);
      setIsConnected(true);
      isConnectedRef.current = true; // Update ref
      setIsSearching(false);
      setRemotePeerId(call.peer);
      
      console.log('Connected to peer:', call.peer);
      
      // Mark as connected in database
      if (peerId) {
        markAsConnected(peerId);
      }
      
      // Leave waiting room when connected
      if (peerId) {
        leaveWaitingRoom(peerId);
      }
      
      // Clear search interval
      if (searchIntervalRef.current) {
        clearInterval(searchIntervalRef.current);
        searchIntervalRef.current = null;
      }
      
      // Clear heartbeat interval
      if (heartbeatIntervalRef.current) {
        clearInterval(heartbeatIntervalRef.current);
        heartbeatIntervalRef.current = null;
      }
    });
    call.on('close', () => {
      cleanupConnection();
    });
  };

  const setupDataListeners = (conn: DataConnection) => {
    dataConnRef.current = conn;
    conn.on('data', (data: any) => {
      if (data && typeof data === 'object' && data.type === 'chat') {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'remote',
            text: data.text,
            timestamp: Date.now(),
            senderName: data.senderName,
            senderGender: data.senderGender,
            action: data.action,
          },
        ]);
      }
    });
    conn.on('open', () => {
      setIsConnected(true);
    });
    conn.on('close', () => {
      cleanupConnection();
    });
  };

  const cleanupConnection = async () => {
    console.log('Cleaning up connection');
    setRemoteStream(null);
    setRemotePeerId('');
    setIsConnected(false);
    isConnectedRef.current = false; // Reset ref
    dataConnRef.current = null;
    callRef.current = null;
    setMessages([]);
    
    // Mark as disconnected in database
    if (peerId) {
      await markAsDisconnected(peerId);
    }
  };

  const connectToPeer = async (targetId: string) => {
    if (!peerRef.current || !targetId) return;

    // Prevent connecting if already connected
    if (isConnectedRef.current || callRef.current) {
      console.log('Cannot connect - already in a call');
      return;
    }

    console.log('Initiating call to:', targetId);
    let stream = localStream;
    if (!stream) {
      stream = await initMedia();
    }

    if (stream) {
      const call = peerRef.current.call(targetId, stream);
      setupCallListeners(call);

      const conn = peerRef.current.connect(targetId);
      setupDataListeners(conn);
    }
  };

  const sendMessage = (text: string, senderName?: string, senderGender?: 'male' | 'female', action?: string) => {
    if (dataConnRef.current && dataConnRef.current.open) {
      dataConnRef.current.send({ 
        type: 'chat', 
        text, 
        senderName, 
        senderGender,
        action 
      });
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'me',
          text,
          timestamp: Date.now(),
          senderName,
          senderGender,
          action,
        },
      ]);
    }
  };

  const startSearching = async () => {
    if (!peerId) return;
    
    setIsSearching(true);
    cleanupConnection();
    
    try {
      // Join waiting room
      await joinWaitingRoom(peerId);
      
      // Start heartbeat to keep presence alive
      if (heartbeatIntervalRef.current) {
        clearInterval(heartbeatIntervalRef.current);
      }
      heartbeatIntervalRef.current = setInterval(() => {
        updateHeartbeat(peerId);
      }, 10000); // Update every 10 seconds
      
      // Start searching for partner
      if (searchIntervalRef.current) {
        clearInterval(searchIntervalRef.current);
      }
      
      searchIntervalRef.current = setInterval(async () => {
        // Stop searching if already connected
        if (isConnectedRef.current) {
          console.log('Already connected, stopping search');
          if (searchIntervalRef.current) {
            clearInterval(searchIntervalRef.current);
            searchIntervalRef.current = null;
          }
          if (heartbeatIntervalRef.current) {
            clearInterval(heartbeatIntervalRef.current);
            heartbeatIntervalRef.current = null;
          }
          setIsSearching(false);
          return;
        }

        try {
          const partner = await findPartner(peerId);
          if (partner) {
            console.log('Found partner:', partner.peer_id);
            
            // Found a partner! Mark both as connected immediately
            await markAsConnected(peerId);
            await markAsConnected(partner.peer_id);
            
            // Clear intervals
            if (searchIntervalRef.current) {
              clearInterval(searchIntervalRef.current);
              searchIntervalRef.current = null;
            }
            if (heartbeatIntervalRef.current) {
              clearInterval(heartbeatIntervalRef.current);
              heartbeatIntervalRef.current = null;
            }
            
            // Connect to partner
            await connectToPeer(partner.peer_id);
          }
        } catch (err) {
          console.error('Search error:', err);
        }
      }, 2000); // Check every 2 seconds
      
    } catch (err) {
      console.error('Failed to join waiting room:', err);
      setError('Failed to start search');
      setIsSearching(false);
    }
  };

  const stopSearching = async () => {
    setIsSearching(false);
    
    if (searchIntervalRef.current) {
      clearInterval(searchIntervalRef.current);
      searchIntervalRef.current = null;
    }
    
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current);
      heartbeatIntervalRef.current = null;
    }
    
    if (peerId) {
      await leaveWaitingRoom(peerId);
    }
  };

  const toggleVideo = (enabled: boolean) => {
    if (localStream) {
      localStream.getVideoTracks().forEach((track) => {
        track.enabled = enabled;
      });
    }
  };

  const toggleAudio = (enabled: boolean) => {
    if (localStream) {
      localStream.getAudioTracks().forEach((track) => {
        track.enabled = enabled;
      });
    }
  };

  return {
    peerId,
    remotePeerId,
    localStream,
    remoteStream,
    messages,
    isConnected,
    isSearching,
    error,
    connectToPeer,
    sendMessage,
    startSearching,
    stopSearching,
    toggleVideo,
    toggleAudio,
    initMedia,
  };
};
