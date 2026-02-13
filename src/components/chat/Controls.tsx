import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Eye,
  EyeOff,
  Flag,
  RotateCcw,
  MessageSquare,
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from '@/lib/utils';

interface ControlsProps {
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  isBlurred: boolean;
  onToggleVideo: () => void;
  onToggleAudio: () => void;
  onToggleBlur: () => void;
  onSkip: () => void;
  onReport: () => void;
  onToggleChat: () => void;
  hasUnread: boolean;
  isSearching: boolean;
  showSkip?: boolean;
}

const Controls: React.FC<ControlsProps> = ({
  isVideoEnabled,
  isAudioEnabled,
  isBlurred,
  onToggleVideo,
  onToggleAudio,
  onToggleBlur,
  onSkip,
  onReport,
  onToggleChat,
  hasUnread,
  isSearching,
  showSkip = true,
}) => {
  return (
    <TooltipProvider>
      {/* Desktop Controls - Compact, Bottom Positioned */}
      <div className="hidden md:flex fixed bottom-3 left-1/2 -translate-x-1/2 items-center gap-2 glass-dark px-6 py-3 rounded-xl shadow-2xl z-40 border border-primary/30">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleVideo}
              className={cn(
                "w-9 h-9 rounded-lg transition-all",
                isVideoEnabled 
                  ? "text-foreground hover:bg-primary/20 bg-card" 
                  : "text-foreground bg-destructive hover:bg-destructive/80"
              )}
            >
              {isVideoEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent><p className="text-xs">{isVideoEnabled ? "Disable Camera" : "Enable Camera"}</p></TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleAudio}
              className={cn(
                "w-9 h-9 rounded-lg transition-all",
                isAudioEnabled 
                  ? "text-foreground hover:bg-primary/20 bg-card" 
                  : "text-foreground bg-destructive hover:bg-destructive/80"
              )}
            >
              {isAudioEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent><p className="text-xs">{isAudioEnabled ? "Mute Microphone" : "Unmute Microphone"}</p></TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleBlur}
              className={cn(
                "w-9 h-9 rounded-lg transition-all",
                isBlurred 
                  ? "text-foreground bg-primary hover:bg-primary/80" 
                  : "text-foreground hover:bg-primary/20 bg-card"
              )}
            >
              {isBlurred ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent><p className="text-xs">{isBlurred ? "Remove Blur" : "Blur My Video"}</p></TooltipContent>
        </Tooltip>

        {showSkip && (
          <>
            <div className="w-[1px] h-8 bg-border mx-1" />

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="default"
                  className="rounded-lg px-6 py-2 font-bold text-sm shadow-lg transition-all h-9 bg-primary hover:bg-primary/90"
                  onClick={onSkip}
                  disabled={isSearching}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  {isSearching ? "Searching..." : "Skip"}
                </Button>
              </TooltipTrigger>
              <TooltipContent><p className="text-xs">Find next person</p></TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onReport}
                  className="w-9 h-9 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/20 bg-card transition-all"
                >
                  <Flag className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent><p className="text-xs">Report User</p></TooltipContent>
            </Tooltip>
          </>
        )}

        <div className="w-[1px] h-8 bg-border mx-1" />

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleChat}
              className="w-9 h-9 rounded-lg text-foreground relative hover:bg-primary/20 bg-card transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              {hasUnread && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full border border-card animate-pulse" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent><p className="text-xs">Toggle Chat</p></TooltipContent>
        </Tooltip>
      </div>

      {/* Mobile Controls - Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 glass-dark border-t border-primary/30 z-40 safe-area-bottom">
        <div className="flex items-center justify-around px-4 py-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleVideo}
            className={cn(
              "w-12 h-12 rounded-xl flex-col gap-1",
              isVideoEnabled 
                ? "text-foreground" 
                : "text-destructive"
            )}
          >
            {isVideoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            <span className="text-[10px]">Video</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleAudio}
            className={cn(
              "w-12 h-12 rounded-xl flex-col gap-1",
              isAudioEnabled 
                ? "text-foreground" 
                  : "text-destructive"
            )}
          >
            {isAudioEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            <span className="text-[10px]">Audio</span>
          </Button>

          {showSkip && (
            <Button
              variant="default"
              size="icon"
              onClick={onSkip}
              disabled={isSearching}
              className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 shadow-lg -mt-8"
            >
              <RotateCcw className="w-6 h-6" />
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleBlur}
            className={cn(
              "w-12 h-12 rounded-xl flex-col gap-1",
              isBlurred ? "text-primary" : "text-foreground"
            )}
          >
            {isBlurred ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            <span className="text-[10px]">Blur</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleChat}
            className="w-12 h-12 rounded-xl flex-col gap-1 text-foreground relative"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-[10px]">Chat</span>
            {hasUnread && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full animate-pulse" />
            )}
          </Button>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default Controls;
