import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Shield, AlertTriangle, Eye, Ban, Flag, Phone, Lock } from 'lucide-react';
import Footer from '@/components/layout/Footer';

const SafetyGuidelinesPage: React.FC = () => {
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
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">Safety Guidelines</h1>
            <p className="text-muted-foreground text-lg">
              Your safety is our top priority
            </p>
          </div>

          {/* Introduction */}
          <Card className="glass-dark border-primary/30">
            <CardContent className="p-6 md:p-8">
              <p className="text-foreground leading-relaxed">
                RandomChat is committed to providing a safe and respectful environment for all users. 
                These safety guidelines will help you protect yourself and others while using our platform. 
                Please read and follow these guidelines carefully to ensure a positive experience for everyone.
              </p>
            </CardContent>
          </Card>

          {/* Stay Safe Online */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Lock className="w-6 h-6 text-primary" />
                Stay Safe Online
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Eye className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Protect Your Personal Information</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Never share personal details such as your full name, address, phone number, email, 
                      school, workplace, or financial information with strangers. Keep your conversations 
                      anonymous and protect your identity.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Be Cautious with Links</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Do not click on suspicious links or download files from other users. These could 
                      contain malware or lead to phishing websites designed to steal your information.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Lock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Use a Secure Connection</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Always use RandomChat on a secure, private internet connection. Avoid using public 
                      Wi-Fi networks when video chatting, as they may not be secure.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recognize Warning Signs */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                Recognize Warning Signs
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Be alert for these red flags and disconnect immediately if you encounter:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Requests for personal information or contact details</li>
                <li>Inappropriate sexual content or advances</li>
                <li>Aggressive, threatening, or harassing behavior</li>
                <li>Attempts to move the conversation to other platforms</li>
                <li>Requests for money, gifts, or financial assistance</li>
                <li>Suspicious links or file sharing attempts</li>
                <li>Anyone claiming to be underage (report immediately)</li>
                <li>Hate speech or discriminatory language</li>
              </ul>
            </CardContent>
          </Card>

          {/* Report and Block */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Flag className="w-6 h-6 text-primary" />
                Report and Block Features
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                If you encounter inappropriate behavior, use our safety tools:
              </p>
              
              <div className="space-y-4">
                <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Flag className="w-5 h-5 text-primary" />
                    <h3 className="font-bold text-foreground">Report User</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Click the Report button to notify our moderation team. Select a reason and provide 
                    details. All reports are reviewed within 24 hours. Your report is anonymous.
                  </p>
                </div>

                <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Ban className="w-5 h-5 text-primary" />
                    <h3 className="font-bold text-foreground">Block User</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Use the Block feature to prevent being matched with a specific user again. 
                    Blocked users cannot contact you or see your profile.
                  </p>
                </div>

                <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <AlertTriangle className="w-5 h-5 text-primary" />
                    <h3 className="font-bold text-foreground">Skip Connection</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    If you feel uncomfortable, simply click Skip to disconnect and find a new match. 
                    You're never obligated to continue a conversation.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Best Practices */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Shield className="w-6 h-6 text-primary" />
                Best Practices for Safe Chatting
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Be Respectful:</strong> Treat others with kindness 
                    and respect. Remember there's a real person on the other side.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Trust Your Instincts:</strong> If something feels 
                    wrong or uncomfortable, disconnect immediately.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Use Blur Feature:</strong> Enable video blur if 
                    you want to maintain privacy while chatting.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Keep It Clean:</strong> Avoid inappropriate content, 
                    language, or behavior that violates our Terms of Service.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Report Violations:</strong> Help us maintain a safe 
                    community by reporting any violations you witness.
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* For Parents and Guardians */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">For Parents and Guardians</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                RandomChat is intended for users 18 years and older. If you are a parent or guardian:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Monitor your child's online activities and device usage</li>
                <li>Educate your children about online safety and privacy</li>
                <li>Use parental control software to restrict access to age-inappropriate sites</li>
                <li>Encourage open communication about their online experiences</li>
                <li>Report any suspected underage users to our moderation team immediately</li>
              </ul>
            </CardContent>
          </Card>

          {/* Emergency Resources */}
          <Card className="glass-dark border-destructive/30 border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-destructive">
                <Phone className="w-6 h-6" />
                Emergency Resources
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                If you or someone you know is in immediate danger, contact local emergency services:
              </p>
              <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 space-y-3">
                <div>
                  <p className="text-foreground font-bold">Emergency Services (US): 911</p>
                  <p className="text-muted-foreground text-sm">For immediate life-threatening situations</p>
                </div>
                <div>
                  <p className="text-foreground font-bold">National Suicide Prevention Lifeline: 988</p>
                  <p className="text-muted-foreground text-sm">24/7 crisis support and suicide prevention</p>
                </div>
                <div>
                  <p className="text-foreground font-bold">Crisis Text Line: Text HOME to 741741</p>
                  <p className="text-muted-foreground text-sm">Free, 24/7 support for those in crisis</p>
                </div>
                <div>
                  <p className="text-foreground font-bold">National Center for Missing & Exploited Children: 1-800-843-5678</p>
                  <p className="text-muted-foreground text-sm">Report child exploitation or missing children</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Our Safety Team */}
          <Card className="glass-dark border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl">Contact Our Safety Team</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Our dedicated safety team is here to help. If you have concerns or need assistance:
              </p>
              <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
                <p className="text-foreground font-medium">Email: safety@randomchat.com</p>
                <p className="text-muted-foreground text-sm mt-2">
                  Available 24/7 • Response within 1 hour for urgent safety issues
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

export default SafetyGuidelinesPage;
