import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Lock, Shield, Eye, Database, UserCheck } from 'lucide-react';
import Footer from '@/components/layout/Footer';

const PrivacyPolicyPage: React.FC = () => {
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
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">Privacy Policy</h1>
            <p className="text-muted-foreground text-lg">
              Last updated: February 12, 2026
            </p>
          </div>

          {/* Introduction */}
          <Card className="glass-dark border-primary/30">
            <CardContent className="p-6 md:p-8">
              <p className="text-foreground leading-relaxed">
                At RandomChat, we take your privacy seriously. This Privacy Policy explains how we collect, 
                use, disclose, and safeguard your information when you use our video chat platform. 
                Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, 
                please do not access the application.
              </p>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Database className="w-6 h-6 text-primary" />
                Information We Collect
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-bold text-foreground mb-2">Personal Information</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We collect minimal personal information to provide our services. This includes:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-2 ml-4">
                  <li>Display name (optional, chosen by you)</li>
                  <li>Gender selection (for matching preferences)</li>
                  <li>Account type (user or creator)</li>
                  <li>Session data for connection management</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-2">Technical Information</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We automatically collect certain information when you use our platform:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-2 ml-4">
                  <li>Device information (browser type, operating system)</li>
                  <li>IP address and general location data</li>
                  <li>Connection quality and performance metrics</li>
                  <li>Usage statistics and interaction patterns</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-2">Communication Data</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Video and audio streams are transmitted peer-to-peer using WebRTC technology. 
                  We do not record, store, or monitor your video conversations. Text chat messages 
                  are temporarily stored in memory during active sessions and are not persisted to our servers.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Your Information */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <UserCheck className="w-6 h-6 text-primary" />
                How We Use Your Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Facilitate video chat connections between users</li>
                <li>Improve and optimize platform performance</li>
                <li>Ensure compliance with our Terms of Service</li>
                <li>Respond to user reports and maintain community safety</li>
                <li>Analyze usage patterns to enhance user experience</li>
                <li>Prevent fraud, abuse, and security incidents</li>
                <li>Comply with legal obligations and law enforcement requests</li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Shield className="w-6 h-6 text-primary" />
                Data Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We implement industry-standard security measures to protect your information:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>End-to-end encryption for peer-to-peer video connections</li>
                <li>Secure HTTPS connections for all data transmission</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Limited data retention policies</li>
                <li>Access controls and authentication mechanisms</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                However, no method of transmission over the Internet or electronic storage is 100% secure. 
                While we strive to use commercially acceptable means to protect your information, 
                we cannot guarantee its absolute security.
              </p>
            </CardContent>
          </Card>

          {/* Your Privacy Rights */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Eye className="w-6 h-6 text-primary" />
                Your Privacy Rights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                You have the right to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your account and associated data</li>
                <li>Opt-out of certain data collection practices</li>
                <li>Withdraw consent for data processing</li>
                <li>Lodge a complaint with a supervisory authority</li>
              </ul>
            </CardContent>
          </Card>

          {/* Third-Party Services */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Third-Party Services</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Our platform may contain links to third-party websites or services. We are not responsible 
                for the privacy practices of these third parties. We encourage you to review their privacy 
                policies before providing any personal information.
              </p>
            </CardContent>
          </Card>

          {/* Children's Privacy */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Children's Privacy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                RandomChat is not intended for users under the age of 18. We do not knowingly collect 
                personal information from children. If you believe we have collected information from a 
                minor, please contact us immediately so we can take appropriate action.
              </p>
            </CardContent>
          </Card>

          {/* Changes to Privacy Policy */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Changes to This Privacy Policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes 
                by posting the new Privacy Policy on this page and updating the "Last updated" date. 
                You are advised to review this Privacy Policy periodically for any changes.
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
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
                <p className="text-foreground font-medium">Email: privacy@randomchat.com</p>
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

export default PrivacyPolicyPage;
