import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { userApi } from '@/lib/api-client'; // Import userApi
import { Video, User as UserIcon, Upload, X, Plus, ArrowLeft, Camera, Loader2, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription } from '@/components/ui/alert';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, profile, refreshProfile, signOut } = useAuth();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [nickname, setNickname] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [newInterest, setNewInterest] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (profile) {
      setNickname(profile.nickname || '');
      setAvatarUrl(profile.avatar_url || '');
      setInterests(profile.interests || []);
    }
  }, [user, profile, navigate]);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/avif'];
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid File Type",
        description: "Please upload a JPEG, PNG, GIF, WEBP, or AVIF image",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    try {
      // Use userApi for upload
      const response = await userApi.uploadAvatar(file);

      setAvatarUrl(response.avatar_url);

      // Update local profile context
      await refreshProfile();

      toast({
        title: "Avatar Uploaded! ✓",
        description: "Avatar uploaded successfully",
      });
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({
        title: "Upload Failed",
        description: error.response?.data?.error || "Failed to upload avatar",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleAddInterest = () => {
    const trimmed = newInterest.trim();
    if (trimmed && !interests.includes(trimmed) && interests.length < 10) {
      setInterests([...interests, trimmed]);
      setNewInterest('');
    }
  };

  const handleRemoveInterest = (interest: string) => {
    setInterests(interests.filter(i => i !== interest));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) return;

    if (!nickname.trim()) {
      toast({
        title: "Nickname Required",
        description: "Please enter a nickname",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      // Use userApi for update
      await userApi.updateProfile({
        nickname: nickname.trim(),
        interests: interests,
      });

      await refreshProfile();

      toast({
        title: 'Profile Updated! 🎉',
        description: 'Your profile has been saved successfully.',
      });

      navigate('/chat');
    } catch (error: any) {
      console.error('Error updating profile:', error);
      toast({
        title: 'Update Failed',
        description: error.response?.data?.error || 'Failed to update profile',
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
      navigate('/');
    } catch (error) {
      console.error('Error logging out:', error);
      toast({
        title: 'Logout Failed',
        description: 'Failed to log out. Please try again.',
        variant: 'destructive',
      });
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-primary/20 glass-dark">
        <div className="max-w-3xl mx-auto px-4 md:px-8 py-6 flex items-center justify-between">
          <Link to="/chat">
            <Button variant="ghost" className="gap-2 hover:bg-primary/10">
              <ArrowLeft className="w-4 h-4" />
              Back to Chat
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center shadow-lg">
              <Video className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold gradient-text">RandomChat</h1>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="gap-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden md:inline">Logout</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl mx-auto px-4 md:px-8 py-12 w-full">
        <div className="space-y-8">
          {/* Title */}
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text">Edit Your Profile</h2>
            <p className="text-muted-foreground">
              Customize your profile to make a great first impression
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Avatar Upload */}
            <Card className="glass-dark border-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-primary" />
                  Profile Avatar
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  {/* Avatar Preview */}
                  <div className="relative">
                    <div className="w-32 h-32 rounded-2xl overflow-hidden bg-primary/10 flex items-center justify-center border-2 border-primary/30">
                      {avatarUrl ? (
                        <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                      ) : (
                        <UserIcon className="w-16 h-16 text-muted-foreground" />
                      )}
                    </div>
                    {uploading && (
                      <div className="absolute inset-0 bg-background/80 rounded-2xl flex items-center justify-center">
                        <Loader2 className="w-8 h-8 animate-spin text-primary" />
                      </div>
                    )}
                  </div>

                  {/* Upload Button */}
                  <div className="flex-1 space-y-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/gif,image/webp,image/avif"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploading}
                      variant="outline"
                      className="w-full md:w-auto rounded-xl border-2 border-primary/30 hover:bg-primary/10"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      {uploading ? "Uploading..." : "Upload Avatar"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Nickname */}
            <Card className="glass-dark border-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserIcon className="w-5 h-5 text-primary" />
                  Nickname
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="Enter your nickname..."
                  className="h-12 rounded-xl bg-card/50 border-primary/30 text-base"
                  maxLength={30}
                  required
                />
              </CardContent>
            </Card>

            {/* Interests */}
            <Card className="glass-dark border-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5 text-primary" />
                  Interests & Hobbies
                </CardTitle>
                <CardDescription>
                  Add tags that describe your interests (max 10)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Interest Tags */}
                {interests.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {interests.map((interest) => (
                      <Badge
                        key={interest}
                        className="px-3 py-2 rounded-xl bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30 transition-colors"
                      >
                        {interest}
                        <button
                          type="button"
                          onClick={() => handleRemoveInterest(interest)}
                          className="ml-2 hover:text-destructive transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Add Interest */}
                {interests.length < 10 && (
                  <div className="flex gap-2">
                    <Input
                      value={newInterest}
                      onChange={(e) => setNewInterest(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddInterest())}
                      placeholder="Type an interest and press Enter..."
                      className="h-12 rounded-xl bg-card/50 border-primary/30"
                      maxLength={20}
                    />
                    <Button
                      type="button"
                      onClick={handleAddInterest}
                      disabled={!newInterest.trim()}
                      className="rounded-xl px-6"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading || !nickname.trim()}
              className="w-full h-14 text-base font-bold rounded-xl shadow-lg"
            >
              {loading ? "Saving..." : "Save Profile & Start Chatting"}
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
