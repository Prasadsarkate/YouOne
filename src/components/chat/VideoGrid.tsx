import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { User, UserCircle, Globe } from 'lucide-react';

interface VideoGridProps {
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  isBlurred: boolean;
  isConnected: boolean;
  isSearching: boolean;
  userName?: string;
  userGender?: 'male' | 'female';
  userInterests?: string[];
  userLanguage?: string;
  remoteUserName?: string;
  remoteUserInterests?: string[];
  remoteUserLanguage?: string;
}

const VideoGrid: React.FC<VideoGridProps> = ({
  localStream,
  remoteStream,
  isBlurred,
  isConnected,
  isSearching,
  userName,
  userGender,
  userInterests = [],
  userLanguage,
  remoteUserName,
  remoteUserInterests = [],
  remoteUserLanguage,
}) => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    if (remoteVideoRef.current && remoteStream) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full h-full">
      {/* Remote Video (Partner) */}
      <div className="video-container group relative h-full">
        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          className={cn(
            "video-feed",
            !isConnected && "opacity-0",
            isConnected && "opacity-100"
          )}
        />
        {!isConnected && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-card via-card/95 to-card backdrop-blur-sm transition-all duration-500">
            <div className="relative mb-8">
              {/* Animated rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full border-4 border-primary/30 pulse-ring" />
                <div className="absolute w-32 h-32 rounded-full border-4 border-primary/50 pulse-ring" style={{ animationDelay: '0.5s' }} />
                <div className="absolute w-24 h-24 rounded-full border-4 border-primary/70 pulse-ring" style={{ animationDelay: '1s' }} />
              </div>
              {/* Center icon */}
              <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-2xl">
                <UserCircle className="w-16 h-16 text-white" />
              </div>
              {isSearching && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full border-t-4 border-primary animate-spin" />
                </div>
              )}
            </div>
            <div className="text-center space-y-3 px-6">
              <p className="text-foreground font-bold text-2xl">
                {isSearching ? "Searching for partner..." : "Ready to connect?"}
              </p>
              {!isSearching && (
                <p className="text-muted-foreground text-sm font-medium">
                  Click "Skip" button to start matching
                </p>
              )}
              {isSearching && (
                <div className="flex items-center justify-center gap-2 text-primary">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              )}
            </div>
          </div>
        )}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          <Badge className="bg-card/90 backdrop-blur-md text-foreground border-primary/30 px-4 py-2 text-sm font-bold shadow-lg">
            <User className="w-4 h-4 mr-2" />
            {remoteUserName || 'Partner'}
          </Badge>
          {remoteUserLanguage && (
            <Badge className="bg-secondary/90 backdrop-blur-md text-secondary-foreground border-secondary/30 px-3 py-1.5 text-xs font-semibold shadow-lg w-fit">
              <Globe className="w-3 h-3 mr-1.5" />
              {remoteUserLanguage.toUpperCase()}
            </Badge>
          )}
        </div>
        {/* Remote User Interests */}
        {isConnected && remoteUserInterests.length > 0 && (
          <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap gap-2 justify-center">
            {remoteUserInterests.slice(0, 5).map((interest, index) => (
              <Badge
                key={index}
                className="bg-primary/80 backdrop-blur-md text-primary-foreground border-primary/50 px-3 py-1 text-xs font-semibold shadow-lg"
              >
                {interest}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Local Video (You) */}
      <div className="video-container group relative h-full">
        <video
          ref={localVideoRef}
          autoPlay
          playsInline
          muted
          className={cn(
            "video-feed",
            isBlurred && "blur-xl"
          )}
        />
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          <Badge className="bg-primary/90 backdrop-blur-md text-primary-foreground border-primary/50 px-4 py-2 text-sm font-bold shadow-lg flex items-center gap-2">
            <span>{userGender === 'male' ? '👨' : userGender === 'female' ? '👩' : '👤'}</span>
            <span>{userName || 'You'}</span>
          </Badge>
          {userLanguage && (
            <Badge className="bg-secondary/90 backdrop-blur-md text-secondary-foreground border-secondary/30 px-3 py-1.5 text-xs font-semibold shadow-lg w-fit">
              <Globe className="w-3 h-3 mr-1.5" />
              {userLanguage.toUpperCase()}
            </Badge>
          )}
        </div>
        {isBlurred && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/20">
            <span className="text-white text-lg font-bold bg-card/90 backdrop-blur-md px-8 py-4 rounded-2xl shadow-2xl border border-primary/30">
              Video Blurred
            </span>
          </div>
        )}
        {/* Local User Interests */}
        {userInterests.length > 0 && (
          <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap gap-2 justify-center">
            {userInterests.slice(0, 5).map((interest, index) => (
              <Badge
                key={index}
                className="bg-primary/80 backdrop-blur-md text-primary-foreground border-primary/50 px-3 py-1 text-xs font-semibold shadow-lg"
              >
                {interest}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoGrid;
