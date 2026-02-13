import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Clock, Users, Lock, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MAX_MATCHES } from '@/contexts/SessionTimerContext';

interface MandatoryLoginDialogProps {
  open: boolean;
  reason: 'time' | 'matches';
  matchCount: number;
}

const MandatoryLoginDialog: React.FC<MandatoryLoginDialogProps> = ({
  open,
  reason,
  matchCount,
}) => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/login');
  };

  const handleSignup = () => {
    navigate('/signup');
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent 
        className="sm:max-w-md"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <DialogTitle className="text-center text-2xl">
            {reason === 'time' ? 'Time\'s Up!' : 'Match Limit Reached!'}
          </DialogTitle>
          <DialogDescription className="text-center text-base pt-2">
            {reason === 'time' ? (
              <>
                You've enjoyed <span className="font-bold text-primary">20 minutes</span> of free chatting!
              </>
            ) : (
              <>
                You've made <span className="font-bold text-primary">{matchCount} connections</span>!
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Stats Display */}
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-dark p-4 rounded-xl text-center border border-primary/20">
              <Clock className="w-6 h-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold text-foreground">20</div>
              <div className="text-xs text-muted-foreground">Minutes Used</div>
            </div>
            <div className="glass-dark p-4 rounded-xl text-center border border-primary/20">
              <Users className="w-6 h-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold text-foreground">{matchCount}</div>
              <div className="text-xs text-muted-foreground">Connections Made</div>
            </div>
          </div>

          {/* Benefits */}
          <div className="glass-dark p-4 rounded-xl border border-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-sm">Continue with Free Account</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Unlimited video chat time
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Unlimited connections
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Save your preferences
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Better match quality
              </li>
            </ul>
          </div>

          {/* Call to Action */}
          <div className="space-y-2">
            <Button
              onClick={handleSignup}
              className="w-full h-12 text-base font-bold bg-gradient-to-r from-primary to-secondary hover:opacity-90"
              size="lg"
            >
              Create Free Account
            </Button>
            <Button
              onClick={handleLogin}
              variant="outline"
              className="w-full h-12 text-base font-semibold"
              size="lg"
            >
              I Already Have an Account
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Sign up takes less than 30 seconds • No credit card required
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MandatoryLoginDialog;
