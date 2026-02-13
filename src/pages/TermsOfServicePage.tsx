import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, FileText, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import Footer from '@/components/layout/Footer';

const TermsOfServicePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-primary/20 glass-dark sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-6">
          <Link to="/chat">
            <Button variant="ghost" className="gap-2 hover:bg-primary/10">
              <ArrowLeft className="w-4 h-4" />
              Back to Chat
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto px-4 md:px-8 py-12">
        <div className="space-y-8">
          {/* Title Section */}
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">Terms of Service</h1>
            <p className="text-muted-foreground text-lg">
              Last updated: February 12, 2026
            </p>
          </div>

          {/* Introduction */}
          <Card className="glass-dark border-primary/30">
            <CardContent className="p-6 md:p-8">
              <p className="text-foreground leading-relaxed">
                Welcome to RandomChat. By accessing or using our video chat platform, you agree to be bound 
                by these Terms of Service. Please read these terms carefully before using our services. 
                If you do not agree to these terms, you may not access or use RandomChat.
              </p>
            </CardContent>
          </Card>

          {/* Acceptance of Terms */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <CheckCircle className="w-6 h-6 text-primary" />
                Acceptance of Terms
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                By creating an account or using RandomChat, you acknowledge that you have read, understood, 
                and agree to be bound by these Terms of Service and our Privacy Policy. You also represent 
                that you are at least 18 years of age and have the legal capacity to enter into this agreement.
              </p>
            </CardContent>
          </Card>

          {/* User Responsibilities */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <CheckCircle className="w-6 h-6 text-primary" />
                User Responsibilities
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                As a user of RandomChat, you agree to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Provide accurate and truthful information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Use the platform in compliance with all applicable laws</li>
                <li>Respect other users and their privacy</li>
                <li>Report any violations of these terms or inappropriate behavior</li>
                <li>Not attempt to circumvent any security measures</li>
                <li>Not use automated systems or bots to access the platform</li>
              </ul>
            </CardContent>
          </Card>

          {/* Prohibited Conduct */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <XCircle className="w-6 h-6 text-destructive" />
                Prohibited Conduct
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                You are strictly prohibited from:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Sharing or displaying nudity, sexual content, or pornographic material</li>
                <li>Engaging in harassment, bullying, or threatening behavior</li>
                <li>Using hate speech or discriminatory language</li>
                <li>Impersonating others or misrepresenting your identity</li>
                <li>Sharing personal information of others without consent</li>
                <li>Promoting illegal activities or substances</li>
                <li>Spamming, scamming, or engaging in fraudulent activities</li>
                <li>Recording or capturing video/audio without explicit consent</li>
                <li>Using the platform for commercial purposes without authorization</li>
                <li>Attempting to exploit, harm, or endanger minors</li>
              </ul>
            </CardContent>
          </Card>

          {/* Content and Intellectual Property */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Content and Intellectual Property</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                All content, features, and functionality of RandomChat, including but not limited to text, 
                graphics, logos, icons, images, audio clips, video clips, and software, are the exclusive 
                property of RandomChat and are protected by international copyright, trademark, and other 
                intellectual property laws.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                You retain ownership of any content you create or share through the platform. However, 
                by using our services, you grant RandomChat a limited, non-exclusive license to use, 
                display, and distribute your content solely for the purpose of providing our services.
              </p>
            </CardContent>
          </Card>

          {/* Privacy and Data Protection */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Privacy and Data Protection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Your privacy is important to us. Our collection and use of personal information is governed 
                by our Privacy Policy. By using RandomChat, you consent to the collection and use of your 
                information as described in our Privacy Policy.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We use peer-to-peer WebRTC technology for video connections, which means your video and 
                audio streams are transmitted directly between users without passing through our servers. 
                We do not record, store, or monitor your video conversations.
              </p>
            </CardContent>
          </Card>

          {/* Disclaimers and Limitations */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <AlertTriangle className="w-6 h-6 text-primary" />
                Disclaimers and Limitations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                RandomChat is provided "as is" and "as available" without warranties of any kind, either 
                express or implied. We do not guarantee that:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>The service will be uninterrupted, secure, or error-free</li>
                <li>The quality of connections will meet your expectations</li>
                <li>Any errors or defects will be corrected</li>
                <li>The platform will be compatible with all devices or browsers</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                To the maximum extent permitted by law, RandomChat shall not be liable for any indirect, 
                incidental, special, consequential, or punitive damages arising from your use of the platform.
              </p>
            </CardContent>
          </Card>

          {/* Account Termination */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Account Termination</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to suspend or terminate your access to RandomChat at any time, 
                with or without notice, for any reason, including but not limited to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Violation of these Terms of Service</li>
                <li>Engaging in prohibited conduct</li>
                <li>Fraudulent or illegal activities</li>
                <li>Multiple user reports or complaints</li>
                <li>Suspicious or harmful behavior</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                You may also terminate your account at any time by discontinuing use of the platform.
              </p>
            </CardContent>
          </Card>

          {/* Indemnification */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Indemnification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                You agree to indemnify, defend, and hold harmless RandomChat and its officers, directors, 
                employees, and agents from any claims, liabilities, damages, losses, and expenses, including 
                reasonable attorney's fees, arising out of or in any way connected with your access to or 
                use of the platform, your violation of these Terms of Service, or your violation of any 
                rights of another person or entity.
              </p>
            </CardContent>
          </Card>

          {/* Changes to Terms */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Changes to Terms of Service</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms of Service at any time. We will notify users 
                of any material changes by posting the updated terms on this page and updating the 
                "Last updated" date. Your continued use of RandomChat after such modifications constitutes 
                your acceptance of the updated terms.
              </p>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Governing Law</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                These Terms of Service shall be governed by and construed in accordance with the laws 
                of the jurisdiction in which RandomChat operates, without regard to its conflict of law 
                provisions. Any disputes arising from these terms shall be resolved through binding arbitration.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Contact Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
                <p className="text-foreground font-medium">Email: legal@randomchat.com</p>
                <p className="text-muted-foreground text-sm mt-2">
                  We will respond to your inquiry within 48 hours.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfServicePage;
