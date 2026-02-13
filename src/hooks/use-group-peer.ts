import { useEffect, useRef, useState, useCallback } from 'react';
import Peer, { MediaConnection, DataConnection } from 'peerjs';
import type { Message, Participant } from '@/types/chat';

export const useGroupPeer = () => {
  const [peerId, setPeerId] = useState<string>('');
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [participants, setParticipants] = useState<Map<string, Participant>>(new Map());
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);

  const peerRef = useRef<Peer | null>(null);
  const callsRef = useRef<Map<string, MediaConnection>>(new Map());
  const dataConnsRef = useRef<Map<string, DataConnection>>(new Map());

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
      console.log('Group Peer initialized with ID:', id);
    });

    peer.on('call', async (call) => {
      console.log('Incoming call from:', call.peer);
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
      console.log('Incoming data connection from:', conn.peer);
      setupDataListeners(conn);
    });

    peer.on('error', (err) => {
      console.error('Peer error:', err);
      setError(err.message);
    });

    return () => {
      peer.destroy();
    };
  }, [localStream, initMedia]);

  const setupCallListeners = (call: MediaConnection) => {
    const remotePeerId = call.peer;
    callsRef.current.set(remotePeerId, call);

    call.on('stream', (stream) => {
      setParticipants((prev) => {
        const newMap = new Map(prev);
        const existing = newMap.get(remotePeerId);
        newMap.set(remotePeerId, {
          peerId: remotePeerId,
          stream,
          dataConn: existing?.dataConn || null,
        });
        return newMap;
      });
    });

    call.on('close', () => {
      removeParticipant(remotePeerId);
    });
  };

  const setupDataListeners = (conn: DataConnection) => {
    const remotePeerId = conn.peer;
    dataConnsRef.current.set(remotePeerId, conn);

    conn.on('data', (data: any) => {
      if (data && typeof data === 'object') {
        if (data.type === 'chat') {
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now().toString() + Math.random(),
              sender: remotePeerId,
              text: data.text,
              timestamp: Date.now(),
            },
          ]);
        } else if (data.type === 'peer_list') {
          // Received list of peers from a connected user
          console.log('Received peer list from', remotePeerId, ':', data.peers);
          // Connect to any peers we're not already connected to
          data.peers.forEach((peerId: string) => {
            if (peerId !== peerRef.current?.id && !dataConnsRef.current.has(peerId) && !callsRef.current.has(peerId)) {
              console.log('Auto-connecting to peer:', peerId);
              connectToSinglePeer(peerId);
            }
          });
        } else if (data.type === 'new_peer') {
          // A peer is announcing themselves
          console.log('New peer announcement from', data.peerId);
          if (data.peerId !== peerRef.current?.id && !dataConnsRef.current.has(data.peerId) && !callsRef.current.has(data.peerId)) {
            console.log('Auto-connecting to new peer:', data.peerId);
            connectToSinglePeer(data.peerId);
          }
        }
      }
    });

    conn.on('open', () => {
      console.log('Data connection opened with', remotePeerId);
      setParticipants((prev) => {
        const newMap = new Map(prev);
        const existing = newMap.get(remotePeerId);
        newMap.set(remotePeerId, {
          peerId: remotePeerId,
          stream: existing?.stream || null,
          dataConn: conn,
        });
        return newMap;
      });

      // Send our peer ID and list of connected peers
      const connectedPeerIds = Array.from(dataConnsRef.current.keys()).filter(id => id !== remotePeerId);
      conn.send({ 
        type: 'peer_list', 
        peers: connectedPeerIds 
      });

      // Announce this new peer to all other connected peers
      dataConnsRef.current.forEach((otherConn, otherPeerId) => {
        if (otherPeerId !== remotePeerId && otherConn.open) {
          otherConn.send({ 
            type: 'new_peer', 
            peerId: remotePeerId 
          });
        }
      });
    });

    conn.on('close', () => {
      console.log('Data connection closed with', remotePeerId);
      removeParticipant(remotePeerId);
    });
  };

  const removeParticipant = (remotePeerId: string) => {
    setParticipants((prev) => {
      const newMap = new Map(prev);
      newMap.delete(remotePeerId);
      return newMap;
    });
    callsRef.current.delete(remotePeerId);
    dataConnsRef.current.delete(remotePeerId);
  };

  const connectToSinglePeer = async (targetId: string) => {
    if (!peerRef.current) {
      console.error('Peer not initialized');
      return;
    }
    
    if (!targetId) {
      console.error('No target ID provided');
      return;
    }
    
    const myId = peerRef.current.id;
    if (targetId === myId) {
      console.log('Cannot connect to self:', targetId);
      return;
    }

    // Check if already connected
    if (callsRef.current.has(targetId) || dataConnsRef.current.has(targetId)) {
      console.log('Already connected to', targetId);
      return;
    }

    let stream = localStream;
    if (!stream) {
      console.log('Initializing media for connection to', targetId);
      stream = await initMedia();
    }

    if (!stream) {
      console.error('Failed to get media stream');
      return;
    }

    console.log('Connecting to:', targetId, 'from:', myId);
    try {
      const call = peerRef.current.call(targetId, stream);
      if (!call) {
        console.error('Failed to create call');
        return;
      }
      setupCallListeners(call);

      const conn = peerRef.current.connect(targetId);
      if (!conn) {
        console.error('Failed to create data connection');
        return;
      }
      setupDataListeners(conn);
    } catch (err) {
      console.error('Error connecting to', targetId, err);
    }
  };

  const connectToMultiplePeers = async (peerIds: string[]) => {
    if (!peerRef.current) {
      console.error('Peer not initialized');
      return;
    }

    const myId = peerRef.current.id;
    console.log('Connecting to multiple peers from:', myId, 'targets:', peerIds);

    let stream = localStream;
    if (!stream) {
      console.log('Initializing media for group call...');
      stream = await initMedia();
    }

    if (stream) {
      for (const targetId of peerIds) {
        if (targetId && targetId !== myId) {
          await connectToSinglePeer(targetId);
        } else if (targetId === myId) {
          console.log('Skipping self:', targetId);
        }
      }
    } else {
      console.error('Failed to initialize media stream');
      setError('Failed to access camera or microphone');
    }
  };

  const sendMessage = (text: string) => {
    // Send to all connected participants
    dataConnsRef.current.forEach((conn) => {
      if (conn.open) {
        conn.send({ type: 'chat', text });
      }
    });

    // Add to local messages
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'me',
        text,
        timestamp: Date.now(),
      },
    ]);
  };

  const disconnectAll = () => {
    callsRef.current.forEach((call) => call.close());
    dataConnsRef.current.forEach((conn) => conn.close());
    setParticipants(new Map());
    setMessages([]);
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
    localStream,
    participants,
    messages,
    error,
    connectToMultiplePeers,
    sendMessage,
    disconnectAll,
    toggleVideo,
    toggleAudio,
    initMedia,
  };
};
