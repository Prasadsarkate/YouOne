import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '@/contexts/UserContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Video,
  Users,
  Settings,
  Crown,
  TrendingUp,
  Clock,
  MessageSquare,
  ArrowRight,
} from 'lucide-react';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  if (!user) {
    navigate('/profile');
    return null;
  }

  const stats = [
    {
      icon: Video,
      label: 'Total Calls',
      value: '0',
      change: '+0%',
      color: 'text-primary',
    },
    {
      icon: Clock,
      label: 'Time Spent',
      value: '0h',
      change: '+0%',
      color: 'text-secondary',
    },
    {
      icon: Users,
      label: 'Connections',
      value: '0',
      change: '+0%',
      color: 'text-accent',
    },
    {
      icon: MessageSquare,
      label: 'Messages',
      value: '0',
      change: '+0%',
      color: 'text-primary',
    },
  ];

  const quickActions = [
    {
      icon: Video,
      title: 'Start Video Chat',
      description: 'Connect with someone new',
      action: () => navigate('/chat'),
      color: 'bg-primary/20 text-primary',
    },
    {
      icon: Users,
      title: 'Group Call',
      description: 'Create a group room',
      action: () => navigate('/chat'),
      color: 'bg-secondary/20 text-secondary',
    },
    {
      icon: Settings,
      title: 'Settings',
      description: 'Manage your preferences',
      action: () => navigate('/settings'),
      color: 'bg-accent/20 text-accent',
    },
    {
      icon: Crown,
      title: 'Upgrade to Premium',
      description: 'Unlock all features',
      action: () => navigate('/pricing'),
      color: 'bg-primary/20 text-primary',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="glass-dark border-b border-white/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <Video className="text-primary-foreground w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-white">RandomChat</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button onClick={() => navigate('/')} variant="ghost" className="text-white/80">
              Home
            </Button>
            <Button onClick={() => navigate('/settings')} variant="ghost" size="icon">
              <Settings className="w-5 h-5 text-white/80" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Welcome back, {user.name}! 👋
              </h2>
              <p className="text-white/60">Here's what's happening with your account</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={user.is_premium ? 'default' : 'secondary'} className="px-4 py-2">
                {user.is_premium ? (
                  <>
                    <Crown className="w-4 h-4 mr-2" />
                    Premium
                  </>
                ) : (
                  'Free Plan'
                )}
              </Badge>
              <Badge variant="outline" className="px-4 py-2 border-white/20 text-white">
                {user.account_type === 'creator' ? 'Creator' : 'User'}
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  {stat.change}
                </Badge>
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/60">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <div
                key={index}
                onClick={action.action}
                className="group relative p-6 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{action.title}</h4>
                  <p className="text-sm text-white/60">{action.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Activity Card */}
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Recent Activity
              </CardTitle>
              <CardDescription className="text-white/60">
                Your latest interactions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-white/40">
                <Video className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No activity yet</p>
                <p className="text-sm mt-2">Start a chat to see your activity here</p>
                <Button
                  onClick={() => navigate('/chat')}
                  className="mt-4"
                  variant="outline"
                >
                  Start Chatting
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Upgrade Card */}
          {!user.is_premium && (
            <Card className="glass-dark border-primary/50 bg-gradient-to-br from-primary/10 to-transparent">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Crown className="w-5 h-5 text-primary" />
                  Upgrade to Premium
                </CardTitle>
                <CardDescription className="text-white/60">
                  Unlock exclusive features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-white/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    HD Video Quality
                  </li>
                  <li className="flex items-center gap-2 text-white/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Group Video Calls
                  </li>
                  <li className="flex items-center gap-2 text-white/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Priority Matching
                  </li>
                  <li className="flex items-center gap-2 text-white/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    No Advertisements
                  </li>
                  <li className="flex items-center gap-2 text-white/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Custom Themes
                  </li>
                </ul>
                <Button
                  onClick={() => navigate('/pricing')}
                  className="w-full"
                  size="lg"
                >
                  Upgrade Now
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Creator Dashboard Link */}
          {user.account_type === 'creator' && (
            <Card className="glass-dark border-secondary/50 bg-gradient-to-br from-secondary/10 to-transparent">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                  Creator Dashboard
                </CardTitle>
                <CardDescription className="text-white/60">
                  Manage your content and analytics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-white/70 mb-6">
                  Access advanced creator tools, view your analytics, and manage your content.
                </p>
                <Button
                  onClick={() => navigate('/creator')}
                  className="w-full"
                  variant="secondary"
                  size="lg"
                >
                  Go to Creator Dashboard
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
