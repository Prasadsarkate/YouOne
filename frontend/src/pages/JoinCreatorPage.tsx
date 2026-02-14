import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Shield, AlertTriangle } from 'lucide-react';
import VideoRecorder from '@/components/creator/VideoRecorder';
import api from '@/lib/api-client';

const JoinCreatorPage: React.FC = () => {
    const { user, loading: authLoading } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        bio: '',
        ig_handle: '',
        twitter_handle: '',
    });
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [submitting, setSubmitting] = useState(false);

    // Redirect if not logged in
    React.useEffect(() => {
        if (!authLoading && !user) navigate('/login');
    }, [user, authLoading, navigate]);

    const handleVideoComplete = (file: File) => {
        setVideoFile(file);
    };

    const handleSubmit = async () => {
        if (!videoFile) return;

        setSubmitting(true);
        try {
            const form = new FormData();
            form.append('bio', formData.bio);
            form.append('video', videoFile);
            form.append('social_links', JSON.stringify({
                instagram: formData.ig_handle,
                twitter: formData.twitter_handle
            }));

            await api.post('/creator/apply.php', form, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            toast({
                title: "Application Submitted",
                description: "Your creator application is under review. You will be notified once verified.",
            });

            navigate('/dashboard');

        } catch (error: any) {
            console.error(error);
            toast({
                title: "Submission Failed",
                description: error.response?.data?.error || "Failed to submit application. Please try again.",
                variant: "destructive"
            });
        } finally {
            setSubmitting(false);
        }
    };

    if (authLoading) return null;

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-12 px-4">
            <div className="max-w-2xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400 mb-2">
                        Join Creator Program
                    </h1>
                    <p className="text-muted-foreground">
                        Monetize your content, grow your audience, and get verified.
                    </p>
                </div>

                <Card className="glass-dark border-primary/20">
                    <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                            <span className={`flex items-center justify-center w-8 h-8 rounded-full border ${step === 1 ? 'bg-primary border-primary text-primary-foreground' : 'border-muted-foreground text-muted-foreground'}`}>1</span>
                            <div className="h-[2px] w-8 bg-muted"></div>
                            <span className={`flex items-center justify-center w-8 h-8 rounded-full border ${step === 2 ? 'bg-primary border-primary text-primary-foreground' : 'border-muted-foreground text-muted-foreground'}`}>2</span>
                        </div>
                        <CardTitle>{step === 1 ? 'Personal Details' : 'Identity Verification'}</CardTitle>
                        <CardDescription>
                            {step === 1 ? 'Tell us a bit about yourself' : 'Record a 30s video to verify your identity'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {step === 1 ? (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Bio</Label>
                                    <Textarea
                                        placeholder="Tell subscribers what you offer..."
                                        value={formData.bio}
                                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Instagram Handle (Optional)</Label>
                                        <Input
                                            placeholder="@username"
                                            value={formData.ig_handle}
                                            onChange={(e) => setFormData({ ...formData, ig_handle: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Twitter Handle (Optional)</Label>
                                        <Input
                                            placeholder="@username"
                                            value={formData.twitter_handle}
                                            onChange={(e) => setFormData({ ...formData, twitter_handle: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <Button className="w-full mt-4" onClick={() => setStep(2)}>
                                    Next Step
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 flex gap-3 text-sm text-yellow-200">
                                    <Shield className="w-5 h-5 shrink-0" />
                                    <p>
                                        For security, your video will be watermarked with the current date, time, and "ChatYou Verification".
                                        This video will only be viewed by admins for verification purposes.
                                    </p>
                                </div>

                                <VideoRecorder onRecordingComplete={handleVideoComplete} />

                                <div className="flex gap-3 mt-6">
                                    <Button variant="outline" onClick={() => setStep(1)} disabled={submitting}>
                                        Back
                                    </Button>
                                    <Button
                                        className="flex-1"
                                        disabled={!videoFile || submitting}
                                        onClick={handleSubmit}
                                    >
                                        {submitting ? (
                                            <>
                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...
                                            </>
                                        ) : (
                                            'Submit Application'
                                        )}
                                    </Button>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default JoinCreatorPage;
