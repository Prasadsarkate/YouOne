import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Shield, ArrowLeft, Check, X, ExternalLink } from 'lucide-react';
import api from '@/lib/api-client';
import { useToast } from '@/hooks/use-toast';

const AdminCreatorApplicationsPage: React.FC = () => {
  const { toast } = useToast();
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [actionDialog, setActionDialog] = useState<'approve' | 'reject' | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/creator_applications.php');
      setApplications(response.data);
    } catch (error) {
      console.error('Error loading applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (action: 'approve' | 'reject') => {
    if (!selectedApp) return;
    if (action === 'reject' && !rejectionReason.trim()) {
      toast({ title: 'Error', description: 'Reason required', variant: 'destructive' });
      return;
    }

    try {
      await api.post('/admin/creator_applications.php', {
        application_id: selectedApp.id,
        action: action,
        reason: rejectionReason
      });

      toast({ title: 'Success', description: `Application ${action}d` });
      setActionDialog(null);
      setSelectedApp(null);
      setRejectionReason('');
      loadApplications();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to update application',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link to="/admin">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">Creator Applications</h1>
                <p className="text-sm text-muted-foreground">Review verification videos</p>
              </div>
            </div>
            <Badge variant="secondary">{applications.length} Pending</Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <p className="text-center text-muted-foreground">Loading...</p>
        ) : applications.length === 0 ? (
          <p className="text-center text-muted-foreground">No pending applications</p>
        ) : (
          <div className="grid gap-6">
            {applications.map((app) => (
              <Card key={app.id}>
                <CardHeader>
                  <div className="flex justify-between">
                    <div>
                      <CardTitle>{app.nickname}</CardTitle>
                      <CardDescription>{app.email}</CardDescription>
                    </div>
                    <Badge>{new Date(app.created_at).toLocaleDateString()}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">{app.bio}</p>

                  {/* Video Player */}
                  <div className="bg-black rounded-lg overflow-hidden max-w-md">
                    <video src={`http://localhost${app.video_path}`} controls className="w-full" />
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button onClick={() => { setSelectedApp(app); setActionDialog('approve'); }} className="gap-2">
                      <Check className="w-4 h-4" /> Approve
                    </Button>
                    <Button variant="destructive" onClick={() => { setSelectedApp(app); setActionDialog('reject'); }} className="gap-2">
                      <X className="w-4 h-4" /> Reject
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Approve Dialog */}
      <Dialog open={actionDialog === 'approve'} onOpenChange={() => setActionDialog(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Approve Creator?</DialogTitle></DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setActionDialog(null)}>Cancel</Button>
            <Button onClick={() => handleAction('approve')}>Approve</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={actionDialog === 'reject'} onOpenChange={() => setActionDialog(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Reject Application</DialogTitle></DialogHeader>
          <Textarea
            placeholder="Reason for rejection..."
            value={rejectionReason}
            onChange={e => setRejectionReason(e.target.value)}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setActionDialog(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => handleAction('reject')}>Reject</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminCreatorApplicationsPage;
