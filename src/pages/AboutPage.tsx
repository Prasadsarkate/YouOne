import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Video, Shield, Globe, Heart, Users, Zap } from 'lucide-react';

const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  const values = [
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your privacy and security are our top priorities. All conversations are encrypted and anonymous.',
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Connect with people from around the world and experience different cultures.',
    },
    {
      icon: Heart,
      title: 'Safe Environment',
      description: 'We maintain a safe and respectful community with robust moderation tools.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Constantly improving with the latest technology to provide the best experience.',
    },
  ];

  const team = [
    {
      name: 'Development Team',
      role: 'Building the Future',
      description: 'Our talented developers work tirelessly to bring you the best video chat experience.',
    },
    {
      name: 'Support Team',
      role: 'Always Here for You',
      description: 'Dedicated support staff available 24/7 to help with any questions or concerns.',
    },
    {
      name: 'Community Team',
      role: 'Keeping It Safe',
      description: 'Ensuring our platform remains a safe and welcoming space for everyone.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="glass-dark border-b border-white/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <Video className="text-primary-foreground w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-white">RandomChat</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button onClick={() => navigate('/')} variant="ghost" className="text-white/80">
              Home
            </Button>
            <Button onClick={() => navigate('/profile')} variant="default">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16 max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About RandomChat
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
            We're on a mission to connect people from around the world through instant,
            anonymous video conversations. Built with privacy, security, and user experience
            at the core.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="relative p-12 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 backdrop-blur-sm mb-16 text-center overflow-hidden">
          <div className="absolute inset-0 bg-white/5" />
          <div className="relative">
            <Users className="w-16 h-16 text-primary mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              To break down barriers and create meaningful connections between people across
              the globe. We believe in the power of human connection and strive to make it
              accessible, safe, and enjoyable for everyone.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{value.title}</h4>
                <p className="text-white/70 text-base leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">Our Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <Card key={index} className="glass-dark border-white/10">
                <CardHeader>
                  <CardTitle className="text-white text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-primary font-medium mb-3">
                    {member.role}
                  </CardDescription>
                  <CardDescription className="text-white/70">
                    {member.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Card className="glass-dark border-white/10">
            <CardContent className="p-8 text-center">
              <div className="text-4xl font-bold text-primary mb-2">1M+</div>
              <div className="text-white/70">Active Users</div>
            </CardContent>
          </Card>
          <Card className="glass-dark border-white/10">
            <CardContent className="p-8 text-center">
              <div className="text-4xl font-bold text-primary mb-2">10M+</div>
              <div className="text-white/70">Connections Made</div>
            </CardContent>
          </Card>
          <Card className="glass-dark border-white/10">
            <CardContent className="p-8 text-center">
              <div className="text-4xl font-bold text-primary mb-2">150+</div>
              <div className="text-white/70">Countries</div>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <Card className="glass-dark border-white/10">
          <CardContent className="p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">
              Join Our Community Today
            </h3>
            <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
              Be part of a global community connecting people through video chat
            </p>
            <Button
              onClick={() => navigate('/profile')}
              size="lg"
              className="text-lg px-8 py-6"
            >
              Get Started Free
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AboutPage;
