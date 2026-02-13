import { useEffect, useRef } from 'react';
import { Badge } from '@/components/ui/badge';
import { User, UserCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Participant } from '@/types/chat';

interface GroupVideoGridProps {
  localStream: MediaStream | null;
  participants: Map<string, Participant>;
  isBlurred: boolean;
}

export const GroupVideoGrid = ({ localStream, participants, isBlurred }: GroupVideoGridProps) => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const participantRefs = useRef<Map<string, HTMLVideoElement>>(new Map());

  // Setup local video
  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  // Setup participant videos
  useEffect(() => {
    participants.forEach((participant, peerId) => {
      const videoElement = participantRefs.current.get(peerId);
      if (videoElement && participant.stream) {
        videoElement.srcObject = participant.stream;
      }
    });
  }, [participants]);

  const totalParticipants = participants.size + 1; // +1 for local user
  
  // Determine grid layout based on participant count
  const getGridClass = () => {
    if (totalParticipants === 1) return 'grid-cols-1';
    if (totalParticipants === 2) return 'grid-cols-1 md:grid-cols-2';
    if (totalParticipants === 3) return 'grid-cols-1 md:grid-cols-3';
    if (totalParticipants === 4) return 'grid-cols-2';
    if (totalParticipants <= 6) return 'grid-cols-2 md:grid-cols-3';
    if (totalParticipants <= 9) return 'grid-cols-2 md:grid-cols-3 lg:grid-cols-3';
    return 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';
  };

  // Get appropriate aspect ratio based on participant count
  const getAspectClass = () => {
    if (totalParticipants <= 2) return 'aspect-video';
    if (totalParticipants <= 4) return 'aspect-video';
    return 'aspect-square md:aspect-video';
  };

  return (
    <div className={cn(
      "grid gap-2 md:gap-4 w-full h-full p-2 md:p-4 overflow-auto",
      getGridClass()
    )}>
      {/* Local Video */}
      <div className={cn(
        "relative bg-black/40 rounded-xl md:rounded-2xl overflow-hidden group",
        getAspectClass()
      )}>
        <video
          ref={localVideoRef}
          autoPlay
          playsInline
          muted
          className={cn(
            "w-full h-full object-cover",
            isBlurred && "blur-xl"
          )}
        />
        <div className="absolute top-2 left-2 md:top-4 md:left-4 z-10">
          <Badge className="bg-black/60 backdrop-blur-md text-white border-white/20 px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm font-semibold shadow-lg">
            <UserCircle className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-1.5" />
            You
          </Badge>
        </div>
        {isBlurred && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-white text-sm md:text-lg font-bold glass-dark px-4 md:px-6 py-2 md:py-3 rounded-full shadow-xl border border-white/20">
              Video Blurred
            </span>
          </div>
        )}
      </div>

      {/* Participant Videos */}
      {Array.from(participants.entries()).map(([peerId, participant]) => (
        <div key={peerId} className={cn(
          "relative bg-black/40 rounded-xl md:rounded-2xl overflow-hidden group",
          getAspectClass()
        )}>
          {participant.stream ? (
            <video
              ref={(el) => {
                if (el) participantRefs.current.set(peerId, el);
              }}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <User className="w-12 h-12 md:w-16 md:h-16 text-white/20 mx-auto mb-2" />
                <p className="text-white/40 text-xs md:text-sm">Connecting...</p>
              </div>
            </div>
          )}
          <div className="absolute top-2 left-2 md:top-4 md:left-4 z-10">
            <Badge className="bg-black/60 backdrop-blur-md text-white border-white/20 px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm font-semibold shadow-lg">
              <User className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-1.5" />
              User {peerId.slice(0, 6)}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  );
};
