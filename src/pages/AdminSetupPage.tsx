import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';

const AdminSetupPage: React.FC = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState('prasadsarkate9699@gmail.com');
  const [password, setPassword] = useState('Prasad@9765');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'signup' | 'verify' | 'complete'>('signup');

  const handleSignup = async () => {
    try {
      setLoading(true);
      
      // Sign up the user
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            nickname: 'Admin',
          }
        }
      });

      if (error) throw error;

      if (data.user) {
        toast({
          title: 'खाता बनाया गया',
          description: 'कृपया अपना ईमेल सत्यापित करें',
        });
        setStep('verify');
      }
    } catch (error: any) {
      console.error('Signup error:', error);
      toast({
        title: 'त्रुटि',
        description: error.message || 'साइनअप विफल रहा',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMakeAdmin = async () => {
    try {
      setLoading(true);
      
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error('कृपया पहले लॉगिन करें');
      }

      // Update role to admin
      const { error } = await supabase
        .from('profiles')
        .update({ role: 'admin' })
        .eq('id', user.id);

      if (error) throw error;

      toast({
        title: 'सफलता',
        description: 'एडमिन भूमिका सफलतापूर्वक असाइन की गई',
      });
      setStep('complete');
    } catch (error: any) {
      console.error('Admin role error:', error);
      toast({
        title: 'त्रुटि',
        description: error.message || 'एडमिन भूमिका असाइन करने में विफल',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <CardTitle>एडमिन सेटअप</CardTitle>
              <CardDescription>एडमिन खाता बनाएं</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 'signup' && (
            <>
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  यह पेज एडमिन खाता बनाने के लिए है। कृपया नीचे दिए गए क्रेडेंशियल्स का उपयोग करें।
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>ईमेल</Label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled
                  />
                </div>

                <div className="space-y-2">
                  <Label>पासवर्ड</Label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled
                  />
                </div>

                <Button
                  onClick={handleSignup}
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? 'प्रोसेस हो रहा है...' : 'एडमिन खाता बनाएं'}
                </Button>
              </div>
            </>
          )}

          {step === 'verify' && (
            <>
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  खाता बनाया गया! अब कृपया:
                  <ol className="list-decimal list-inside mt-2 space-y-1">
                    <li>अपना ईमेल चेक करें और सत्यापन लिंक पर क्लिक करें</li>
                    <li>सत्यापन के बाद, इस ईमेल और पासवर्ड से लॉगिन करें</li>
                    <li>फिर नीचे दिए गए बटन पर क्लिक करें</li>
                  </ol>
                </AlertDescription>
              </Alert>

              <Button
                onClick={handleMakeAdmin}
                disabled={loading}
                className="w-full"
              >
                {loading ? 'प्रोसेस हो रहा है...' : 'एडमिन भूमिका असाइन करें'}
              </Button>
            </>
          )}

          {step === 'complete' && (
            <>
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  बधाई हो! एडमिन खाता सफलतापूर्वक सेटअप हो गया है।
                  अब आप /admin पेज एक्सेस कर सकते हैं।
                </AlertDescription>
              </Alert>

              <Button
                onClick={() => window.location.href = '/admin'}
                className="w-full"
              >
                एडमिन डैशबोर्ड पर जाएं
              </Button>
            </>
          )}

          <div className="text-center text-sm text-muted-foreground">
            <p>या SQL से सीधे एडमिन बनाएं:</p>
            <code className="block mt-2 p-2 bg-muted rounded text-xs">
              UPDATE profiles SET role = 'admin' WHERE email = '{email}';
            </code>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSetupPage;
