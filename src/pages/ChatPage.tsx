import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { usePeer } from '@/hooks/use-peer';
import { useGroupPeer } from '@/hooks/use-group-peer';
import { useAuth } from '@/contexts/AuthContext';
import { useMatching } from '@/contexts/MatchingContext';
import { useSessionTimer } from '@/contexts/SessionTimerContext';
import { FEATURE_FLAGS } from '@/config/features';
import VideoGrid from '@/components/chat/VideoGrid';
import { GroupVideoGrid } from '@/components/chat/GroupVideoGrid';
import ChatPanel from '@/components/chat/ChatPanel';
import Controls from '@/components/chat/Controls';
import ReportDialog from '@/components/chat/ReportDialog';
import ChatSidebar from '@/components/chat/ChatSidebar';
import { type GenderPreference } from '@/components/chat/GenderFilter';
import PremiumUpgradeDialog from '@/components/chat/PremiumUpgradeDialog';
import MandatoryLoginDialog from '@/components/auth/MandatoryLoginDialog';
import Footer from '@/components/layout/Footer';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldCheck, Users, Video, Copy, Check, Link as LinkIcon, Settings, Filter, Clock, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import MatchingPreferences from '@/components/matching/MatchingPreferences';
import { calculateMatchScore, getSharedInterests } from '@/lib/matching';

type ChatMode = 'duo' | 'group';

const ChatPage: React.FC = () => {
  const location = useLocation();
  const { profile } = useAuth();
  const { preferences, setPreferences, syncWithProfile } = useMatching();
  const { toast } = useToast();
  const { 
    timeRemaining, 
    matchCount, 
    isExpired, 
    startSession, 
    incrementMatchCount, 
    resetSession,
    formatTime 
  } = useSessionTimer();
  const [chatMode, setChatMode] = useState<ChatMode>('duo');
  
  // Check if we should skip intro (from HomePage navigation)
  const skipIntro = location.state?.skipIntro || false;

  // Sync preferences with profile when user logs in
  useEffect(() => {
    if (profile?.id) {
      syncWithProfile(profile.id);
    }
  }, [profile?.id]);

  // Start session timer for guest users
  useEffect(() => {
    if (!profile && timeRemaining === 1200 && matchCount === 0) {
      // First time guest user - start the session
      startSession();
    }
  }, [profile, timeRemaining, matchCount]);

  // Reset session when user logs in
  useEffect(() => {
    if (profile) {
      resetSession();
    }
  }, [profile]);

  // Warning when 5 minutes remaining
  useEffect(() => {
    if (!profile && timeRemaining === 300) {
      toast({
        title: "⏰ 5 Minutes Remaining",
        description: "Sign up now to continue chatting without limits!",
        variant: "destructive",
      });
    }
  }, [timeRemaining, profile, toast]);

  // Warning when 3 matches remaining
  useEffect(() => {
    if (!profile && matchCount === 5) {
      toast({
        title: "⚠️ 2 Matches Left",
        description: "Create a free account to continue chatting!",
        variant: "destructive",
      });
    }
  }, [matchCount, profile, toast]);
  
  // Duo chat hooks
  const duoPeer = usePeer();
  
  // Group chat hooks
  const groupPeer = useGroupPeer();
  
  // Use appropriate hook based on mode
  const currentPeer = chatMode === 'duo' ? duoPeer : groupPeer;
  const {
    peerId,
    localStream,
    messages,
    error,
    sendMessage,
    toggleVideo,
    toggleAudio,
    initMedia,
  } = currentPeer;

  // Duo-specific
  const { remoteStream, isConnected: duoConnected, isSearching, connectToPeer, startSearching } = duoPeer;
  
  // Group-specific
  const { participants, connectToMultiplePeers, disconnectAll } = groupPeer;
  
  // Determine connection state based on mode
  const isConnected = chatMode === 'duo' ? duoConnected : participants.size > 0;

  const [isBlurred, setIsBlurred] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [targetId, setTargetId] = useState('');
  const [groupIds, setGroupIds] = useState('');
  const [copied, setCopied] = useState(false);
  const [connectDialogOpen, setConnectDialogOpen] = useState(false);
  const [groupDialogOpen, setGroupDialogOpen] = useState(false);
  const [showSafetyAlert, setShowSafetyAlert] = useState(true);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [userName, setUserName] = useState('');
  const [userGender, setUserGender] = useState<'male' | 'female'>('male');
  const [tempName, setTempName] = useState('');
  const [tempGender, setTempGender] = useState<'male' | 'female'>('male');
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [genderPreference, setGenderPreference] = useState<GenderPreference>('both');
  const [premiumDialogOpen, setPremiumDialogOpen] = useState(false);
  const [selectedPremiumGender, setSelectedPremiumGender] = useState<'male' | 'female' | undefined>();
  const [preferencesDialogOpen, setPreferencesDialogOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cameraPermissionGranted, setCameraPermissionGranted] = useState(false);

  // Check camera permission and auto-start if granted
  const checkCameraPermissionAndStart = useCallback(async () => {
    try {
      const permissionStatus = await navigator.permissions.query({ name: 'camera' as PermissionName });
      if (permissionStatus.state === 'granted') {
        setCameraPermissionGranted(true);
        // Auto-start media
        await initMedia();
      }
    } catch (error) {
      console.log('Permission check not supported, will request on first use');
    }
  }, [initMedia]);

  // Load saved profile from localStorage on mount
  useEffect(() => {
    // NEVER show profile dialog for logged-in users
    if (profile) {
      setProfileDialogOpen(false);
      return;
    }

    // Skip intro if coming from HomePage as logged-in user
    if (skipIntro) {
      setProfileDialogOpen(false);
      return;
    }

    const savedName = localStorage.getItem('randomchat_username');
    const savedGender = localStorage.getItem('randomchat_gender') as 'male' | 'female' | null;
    
    if (savedName && savedGender) {
      setUserName(savedName);
      setUserGender(savedGender);
      setTempName(savedName);
      setTempGender(savedGender);
      // Don't show profile dialog if data exists
      setProfileDialogOpen(false);
      
      // Auto-start camera if profile exists and not logged in
      checkCameraPermissionAndStart();
    } else {
      // Show profile dialog only if no saved data AND not logged in AND not skipIntro
      setProfileDialogOpen(true);
    }
  }, [profile, skipIntro, checkCameraPermissionAndStart]);

  // Auto-start camera for logged-in users
  useEffect(() => {
    if (profile && !localStream) {
      checkCameraPermissionAndStart();
    }
  }, [profile, localStream, checkCameraPermissionAndStart]);

  // Mock remote user data for demonstration
  // In a real implementation, this would come from the WebRTC signaling
  const mockRemoteUser = {
    interests: ['Gaming', 'Music', 'Technology'],
    language: 'en',
  };

  // Calculate match score
  const matchScore = isConnected
    ? calculateMatchScore(
        { interests: preferences.interests, language: preferences.language },
        mockRemoteUser
      )
    : 0;

  const sharedInterests = isConnected
    ? getSharedInterests(preferences.interests, mockRemoteUser.interests)
    : [];

  const sameLanguage = isConnected && preferences.language === mockRemoteUser.language;

  // Auto-hide safety alert after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSafetyAlert(false);
    }, 5000);
    
    return () => clearTimeout(timer);
  }, []);

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    if (targetId.trim()) {
      connectToPeer(targetId.trim());
      toast({
        title: "Connecting...",
        description: "Attempting to connect with your partner.",
      });
      setTargetId('');
      setConnectDialogOpen(false);
    }
  };

  const handleGroupConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (groupIds.trim()) {
      // Switch to group mode
      setChatMode('group');
      
      // Ensure group peer has media initialized
      if (!groupPeer.localStream) {
        await groupPeer.initMedia();
      }
      
      // Parse IDs (comma or newline separated)
      const ids = groupIds
        .split(/[,\n]/)
        .map(id => id.trim())
        .filter(id => id.length > 0);
      
      if (ids.length > 0) {
        connectToMultiplePeers(ids);
        toast({
          title: "Connecting to Group...",
          description: `Connecting to ${ids.length} participant(s).`,
        });
      }
      
      setGroupIds('');
      setGroupDialogOpen(false);
    }
  };

  const handleLeaveGroup = () => {
    disconnectAll();
    setChatMode('duo');
    toast({
      title: "Left Group",
      description: "You have left the group chat.",
    });
  };

  // Handle messages unread status
  useEffect(() => {
    if (messages.length > 0 && !isChatOpen && messages[messages.length - 1].sender === 'remote') {
      setHasUnread(true);
    }
  }, [messages, isChatOpen]);

  // Reset unread when chat opens
  useEffect(() => {
    if (isChatOpen) {
      setHasUnread(false);
    }
  }, [isChatOpen]);

  useEffect(() => {
    if (error) {
      toast({
        title: "Connection Error",
        description: error,
        variant: "destructive",
      });
    }
  }, [error, toast]);

  useEffect(() => {
    if (isConnected) {
      // Increment match count for guest users
      if (!profile) {
        incrementMatchCount();
      }
      
      toast({
        title: "Connected! 🎉",
        description: "You can now chat with your partner.",
      });
      setConnectDialogOpen(false);
    }
  }, [isConnected, toast, profile]);

  const handleSkip = () => {
    // Block skip if session expired for guest users
    if (!profile && isExpired) {
      toast({
        title: "Session Expired",
        description: "Please sign up or log in to continue chatting.",
        variant: "destructive",
      });
      return;
    }

    startSearching();
    toast({
      title: "Searching...",
      description: "Looking for a new partner to chat with.",
    });
  };

  const handleToggleVideo = () => {
    const newState = !isVideoEnabled;
    setIsVideoEnabled(newState);
    toggleVideo(newState);
  };

  const handleToggleAudio = () => {
    const newState = !isAudioEnabled;
    setIsAudioEnabled(newState);
    toggleAudio(newState);
  };

  const handleToggleBlur = () => {
    setIsBlurred(!isBlurred);
  };

  const handleSendMessage = (text: string, action?: string) => {
    // Basic text filtering
    const inappropriateWords = ['badword1', 'badword2']; // Example
    let filteredText = text;
    inappropriateWords.forEach(word => {
      const regex = new RegExp(word, 'gi');
      filteredText = filteredText.replace(regex, '***');
    });

    sendMessage(filteredText, userName, userGender, action);
  };

  const copyPeerId = () => {
    navigator.clipboard.writeText(peerId);
    setCopied(true);
    toast({
      description: "Your ID copied to clipboard! Share it with a friend.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName.trim()) {
      const trimmedName = tempName.trim();
      setUserName(trimmedName);
      setUserGender(tempGender);
      
      // Save to localStorage for persistence
      localStorage.setItem('randomchat_username', trimmedName);
      localStorage.setItem('randomchat_gender', tempGender);
      
      setProfileDialogOpen(false);
      
      toast({
        title: "Profile Set! 🎉",
        description: `Welcome ${trimmedName}! You're all set to chat.`,
      });
      
      // Auto-start camera after profile setup
      try {
        await initMedia();
        setCameraPermissionGranted(true);
      } catch (error) {
        console.error('Failed to initialize media:', error);
      }
    }
  };

  const handleReport = (reason: string, details: string) => {
    // In a real app, this would send the report to the backend
    console.log('Report submitted:', { reason, details });
    
    // Skip to next user after reporting
    if (chatMode === 'duo') {
      handleSkip();
    }
  };

  const handleBlock = () => {
    // In a real app, this would add the user to a block list
    console.log('User blocked');
    
    // Skip to next user after blocking
    if (chatMode === 'duo') {
      handleSkip();
    }
  };

  const handleReportClick = () => {
    setReportDialogOpen(true);
  };

  const handleGenderFilterChange = (value: GenderPreference) => {
    const isPremium = profile?.is_premium || false;
    
    // If selecting male or female and not premium
    if ((value === 'male' || value === 'female') && !isPremium) {
      // Check if premium features are enabled
      if (FEATURE_FLAGS.PREMIUM_GENDER_FILTER) {
        setSelectedPremiumGender(value);
        setPremiumDialogOpen(true);
        return;
      } else {
        // Premium features disabled - show coming soon message
        toast({
          title: "🚀 Coming Soon",
          description: "Premium gender filtering will be available soon! Stay tuned.",
        });
        return;
      }
    }
    
    // Otherwise, update the preference
    setGenderPreference(value);
    toast({
      title: "Filter Updated",
      description: `Now matching with: ${value === 'both' ? 'Everyone' : value === 'male' ? 'Males' : 'Females'}`,
    });
  };

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden relative">
      {/* Profile Setup Dialog - Only show if no saved profile */}
      <Dialog open={profileDialogOpen} onOpenChange={(open) => {
        // Prevent closing if no profile data exists
        if (!open && !userName) {
          return;
        }
        setProfileDialogOpen(open);
      }}>
        <DialogContent className="sm:max-w-md glass-dark border-primary/30" onInteractOutside={(e) => {
          // Prevent closing by clicking outside if no profile exists
          if (!userName) {
            e.preventDefault();
          }
        }}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold gradient-text">Welcome to RandomChat! 👋</DialogTitle>
            <DialogDescription className="text-base text-muted-foreground">
              Set up your profile to start chatting with people around the world
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveProfile} className="space-y-6 py-4">
            <div className="space-y-3">
              <Label htmlFor="name" className="text-sm font-bold text-foreground">Your Name</Label>
              <Input
                id="name"
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                placeholder="Enter your name..."
                className="text-base h-12 rounded-xl bg-card/50 border-primary/30 focus:ring-2 focus:ring-primary/50"
                required
              />
              <p className="text-xs text-muted-foreground font-medium">
                This name will be visible to other users
              </p>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-bold text-foreground">Gender</Label>
              <RadioGroup value={tempGender} onValueChange={(value) => setTempGender(value as 'male' | 'female')}>
                <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-primary/30 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male" className="flex-1 cursor-pointer font-semibold text-base">
                    Male 👨
                  </Label>
                </div>
                <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-primary/30 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female" className="flex-1 cursor-pointer font-semibold text-base">
                    Female 👩
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Button 
              type="submit" 
              className="w-full font-bold text-base py-7 rounded-xl shadow-lg transition-all hover:scale-[1.02]"
              disabled={!tempName.trim()}
            >
              Allow Access & Start Chatting
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Top Header/Status */}
      <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-primary/20 glass-dark z-30 shadow-[0_4px_24px_0_rgba(0,0,0,0.3)]">
        {/* Left Section: Logo, Tagline, Interest Tag */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Logo */}
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center shadow-lg ring-2 ring-primary/30 flex-shrink-0">
            <Video className="text-white w-5 h-5" />
          </div>
          
          {/* Title and Tagline */}
          <div className="flex flex-col justify-center">
            <h1 className="text-lg md:text-xl font-bold tracking-tight gradient-text leading-none">RandomChat</h1>
            <p className="text-xs text-muted-foreground hidden md:block leading-none mt-0.5">Connect with people worldwide</p>
          </div>
          
          {/* Interest Tag */}
          {preferences.interests.length > 0 && (
            <Badge variant="secondary" className="h-8 px-3 text-xs font-semibold flex items-center">
              {preferences.interests.slice(0, 2).join(', ')}
              {preferences.interests.length > 2 && ` +${preferences.interests.length - 2}`}
            </Badge>
          )}
        </div>

        {/* Right Section: Timer, Filters, Buttons, Status */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Session Timer for Guest Users */}
          {!profile && (
            <Badge 
              variant={timeRemaining < 300 ? "destructive" : "secondary"}
              className={cn(
                "h-8 gap-1.5 px-3 font-bold text-xs flex items-center",
                timeRemaining < 300 && "animate-pulse"
              )}
            >
              <Clock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{formatTime()}</span>
              <span className="sm:hidden">{Math.floor(timeRemaining / 60)}m</span>
            </Badge>
          )}

          {/* Filters Button */}
          <Button
            variant="ghost"
            size="sm"
            className="h-8 gap-2 px-3 font-semibold hover:bg-primary/10 flex items-center"
            onClick={() => setSidebarOpen(true)}
          >
            <Filter className="w-3.5 h-3.5" />
            <span className="hidden sm:inline text-xs">Filters</span>
          </Button>

          {/* Profile Button (for logged-in users) or Login Button (for guests) */}
          {profile ? (
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-2 px-3 font-semibold border-primary/30 hover:bg-primary/10 flex items-center"
              onClick={() => window.location.href = '/profile'}
            >
              {profile.avatar_url ? (
                <img src={profile.avatar_url} alt="Avatar" className="w-4 h-4 rounded-full" />
              ) : (
                <UserCircle className="w-4 h-4" />
              )}
              <span className="hidden sm:inline text-xs">{profile.nickname || 'Profile'}</span>
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-2 px-3 font-semibold border-primary/30 hover:bg-primary/10 flex items-center"
              onClick={() => window.location.href = '/login'}
            >
              <span className="text-xs">Login</span>
            </Button>
          )}

          {/* Duo Connect Dialog Button */}
          {!isConnected && localStream && chatMode === 'duo' && (
            <Dialog open={connectDialogOpen} onOpenChange={setConnectDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  variant="default" 
                  size="sm" 
                  className="h-8 gap-2 px-3 font-semibold flex items-center"
                  disabled={!profile && isExpired}
                >
                  <LinkIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline text-xs">Connect</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-xl">Connect with Partner</DialogTitle>
                  <DialogDescription className="text-base">
                    Share your ID or enter partner's ID to start chatting
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  {/* Your ID Section */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Your ID</label>
                    <div className="flex gap-2">
                      <Input
                        value={peerId}
                        readOnly
                        className="font-mono text-sm bg-muted"
                      />
                      <Button
                        onClick={copyPeerId}
                        size="icon"
                        variant="secondary"
                      >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Share this ID with your friend to connect
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground font-semibold">OR</span>
                    </div>
                  </div>

                  {/* Enter Partner ID Section */}
                  <form onSubmit={handleConnect} className="space-y-3">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold">Partner's ID</label>
                      <Input
                        type="text"
                        value={targetId}
                        onChange={(e) => setTargetId(e.target.value)}
                        placeholder="Paste partner's ID here..."
                        className="font-mono text-sm"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full font-semibold"
                      disabled={!targetId.trim() || !peerId}
                    >
                      Connect Now
                    </Button>
                  </form>
                </div>
              </DialogContent>
            </Dialog>
          )}

          {/* Group Chat Dialog Button */}
          {localStream && (
            <Dialog 
              open={groupDialogOpen} 
              onOpenChange={(open) => {
                setGroupDialogOpen(open);
                // Reset to duo mode when closing dialog if not connected to anyone
                if (!open && chatMode === 'group' && participants.size === 0) {
                  setChatMode('duo');
                }
              }}
            >
              <DialogTrigger asChild>
                <Button 
                  variant={chatMode === 'group' ? 'secondary' : 'outline'} 
                  size="sm" 
                  className="h-8 gap-2 px-3 font-semibold flex items-center"
                  disabled={!profile && isExpired}
                  onClick={() => {
                    // Initialize group peer media when button is clicked
                    if (!groupPeer.localStream) {
                      groupPeer.initMedia();
                    }
                  }}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline text-xs">Group Chat</span>
                  {chatMode === 'group' && participants.size > 0 && (
                    <Badge variant="default" className="ml-1 px-1.5 py-0.5 text-[10px] leading-none">
                      {participants.size + 1}
                    </Badge>
                  )}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-xl">Group Video Chat</DialogTitle>
                  <DialogDescription className="text-base">
                    Share your ID with friends or enter multiple IDs to start a group call
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  {/* Info Alert */}
                  <Alert className="bg-primary/10 border-primary/30">
                    <Users className="h-4 w-4" />
                    <AlertDescription className="text-xs">
                      <strong>Quick Start:</strong> Share your Group ID with friends. They only need to enter YOUR ID - the system will automatically connect everyone together! Keep this dialog open to receive connections.
                    </AlertDescription>
                  </Alert>

                  {/* Your ID Section */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Your Group ID</label>
                    <div className="flex gap-2">
                      <Input
                        value={groupPeer.peerId || 'Initializing...'}
                        readOnly
                        className="font-mono text-sm bg-muted"
                      />
                      <Button
                        onClick={() => {
                          if (groupPeer.peerId) {
                            navigator.clipboard.writeText(groupPeer.peerId);
                            setCopied(true);
                            toast({
                              description: "Group ID copied to clipboard! Share it with friends.",
                            });
                            setTimeout(() => setCopied(false), 2000);
                          }
                        }}
                        size="icon"
                        variant="secondary"
                        disabled={!groupPeer.peerId}
                      >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Share this ID with all participants (different from your duo ID)
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground font-semibold">OR</span>
                    </div>
                  </div>

                  {/* Enter Multiple IDs Section */}
                  <form onSubmit={handleGroupConnect} className="space-y-3">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold">Participants' IDs</label>
                      <Textarea
                        value={groupIds}
                        onChange={(e) => setGroupIds(e.target.value)}
                        placeholder="Enter IDs separated by commas or new lines..."
                        className="font-mono text-sm min-h-[100px]"
                        rows={4}
                      />
                      <p className="text-xs text-muted-foreground">
                        Add multiple IDs (one per line or comma-separated)
                      </p>
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full font-semibold"
                      disabled={!groupIds.trim() || !peerId}
                    >
                      Start Group Call
                    </Button>
                  </form>

                  {/* Leave Group Button */}
                  {chatMode === 'group' && participants.size > 0 && (
                    <Button 
                      variant="destructive" 
                      className="w-full font-semibold"
                      onClick={handleLeaveGroup}
                    >
                      Leave Group
                    </Button>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          )}

          {/* Status Badge */}
          <Badge className={cn(
            "h-8 flex items-center gap-2 px-3 rounded-lg font-bold text-xs shadow-lg border-2 transition-all",
            isConnected 
              ? "bg-green-500/20 border-green-500/50 text-green-400" 
              : isSearching 
              ? "bg-yellow-500/20 border-yellow-500/50 text-yellow-400" 
              : "bg-muted/50 border-border text-muted-foreground"
          )}>
            <div className={cn(
              "w-2 h-2 rounded-full flex-shrink-0",
              isConnected 
                ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" 
                : isSearching 
                ? "bg-yellow-500 animate-pulse shadow-[0_0_8px_rgba(234,179,8,0.8)]" 
                : "bg-muted-foreground"
            )} />
            <span className="uppercase tracking-wider leading-none">
              {chatMode === 'group' ? `GROUP (${participants.size + 1})` : isConnected ? 'Connected' : isSearching ? 'Searching' : 'Ready'}
            </span>
          </Badge>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-2">
        {/* Safety Alert - Compact */}
        {showSafetyAlert && (
          <div className="w-full max-w-6xl mb-3 animate-in fade-in slide-in-from-top duration-500">
            <Alert className="glass-dark border-primary/40 py-2 shadow-[0_8px_32px_0_rgba(33,150,243,0.15)]">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <AlertTitle className="text-xs font-bold uppercase tracking-wide text-foreground mb-1">Safety First</AlertTitle>
              <AlertDescription className="text-xs text-muted-foreground font-medium">
                Conversations are anonymous. Report any inappropriate behavior instantly.
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Video Display - Large Professional Windows, 80% Height */}
        <div className="w-full max-w-6xl mb-6" style={{ height: 'calc(80vh - 80px)' }}>
          {chatMode === 'duo' ? (
            <VideoGrid
              localStream={localStream}
              remoteStream={remoteStream}
              isBlurred={isBlurred}
              isConnected={isConnected}
              isSearching={isSearching}
              userName={profile?.nickname || userName}
              userGender={userGender}
              userInterests={profile?.interests || preferences.interests || []}
              userLanguage={preferences.language}
              remoteUserName={undefined}
              remoteUserInterests={[]}
              remoteUserLanguage={undefined}
            />
          ) : (
            <GroupVideoGrid
              localStream={localStream}
              participants={participants}
              isBlurred={isBlurred}
            />
          )}
        </div>
      </main>

      {/* Chat Sidebar - Filters and Match Info */}
      <ChatSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        genderPreference={genderPreference}
        onGenderChange={handleGenderFilterChange}
        isPremium={profile?.is_premium || false}
        matchScore={matchScore}
        sharedInterests={sharedInterests}
        sameLanguage={sameLanguage}
        isConnected={isConnected}
        onOpenPreferences={() => {
          setSidebarOpen(false);
          setPreferencesDialogOpen(true);
        }}
      />

      {/* Floating Controls */}
      <Controls
        isVideoEnabled={isVideoEnabled}
        isAudioEnabled={isAudioEnabled}
        isBlurred={isBlurred}
        onToggleVideo={handleToggleVideo}
        onToggleAudio={handleToggleAudio}
        onToggleBlur={handleToggleBlur}
        onSkip={handleSkip}
        onReport={handleReportClick}
        onToggleChat={() => setIsChatOpen(!isChatOpen)}
        hasUnread={hasUnread}
        isSearching={isSearching}
        showSkip={chatMode === 'duo'}
      />

      {/* Chat Overlay */}
      <ChatPanel
        messages={messages}
        onSendMessage={handleSendMessage}
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      {/* Report Dialog */}
      <ReportDialog
        open={reportDialogOpen}
        onOpenChange={setReportDialogOpen}
        onReport={handleReport}
        onBlock={handleBlock}
      />

      {/* Premium Upgrade Dialog - Only show if premium features enabled */}
      {FEATURE_FLAGS.PREMIUM_FEATURES_ENABLED && (
        <PremiumUpgradeDialog
          open={premiumDialogOpen}
          onOpenChange={setPremiumDialogOpen}
          selectedGender={selectedPremiumGender}
        />
      )}

      {/* Matching Preferences Dialog */}
      <Dialog open={preferencesDialogOpen} onOpenChange={setPreferencesDialogOpen}>
        <DialogContent className="sm:max-w-2xl glass-dark border-primary/30 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              Update Your Preferences
            </DialogTitle>
            <DialogDescription className="text-base">
              Change your interests and language to find better matches
            </DialogDescription>
          </DialogHeader>
          <MatchingPreferences
            initialInterests={preferences.interests}
            initialLanguage={preferences.language}
            onPreferencesSet={(interests, language) => {
              setPreferences({ interests, language });
              setPreferencesDialogOpen(false);
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Initial Permission Banner */}
      {!localStream && !error && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="max-w-md p-8 glass-dark rounded-3xl text-center border border-white/10 mx-4">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Video className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Welcome to RandomChat</h2>
            <p className="text-white/60 mb-8">Chat with thousands of people instantly. We need access to your camera and microphone to get started.</p>
            <button
              onClick={() => initMedia()}
              className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold hover:opacity-90 transition-opacity active:scale-[0.98]"
            >
              Allow Access & Start
            </button>
            <p className="mt-4 text-[10px] text-white/30 uppercase tracking-widest">Privacy First • No Identity Required</p>
          </div>
        </div>
      )}

      {/* Mandatory Login Dialog for Expired Sessions */}
      {!profile && isExpired && (
        <MandatoryLoginDialog
          open={true}
          reason={timeRemaining === 0 ? 'time' : 'matches'}
          matchCount={matchCount}
        />
      )}
    </div>
  );
};

export default ChatPage;
