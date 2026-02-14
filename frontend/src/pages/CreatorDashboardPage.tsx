import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '@/contexts/UserContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Video,
  TrendingUp,
  Users,
  Eye,
  Clock,
  DollarSign,
  BarChart3,
  Settings,
  Crown,
} from 'lucide-react';

const CreatorDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  if (!user) {
    navigate('/profile');
    return null;
  }

  if (user.account_type !== 'creator') {
    navigate('/dashboard');
    return null;
  }

  const stats = [
    {
      icon: Eye,
      label: 'Total Views',
      value: '0',
      change: '+0%',
      color: 'text-primary',
    },
    {
      icon: Users,
      label: 'Followers',
      value: '0',
      change: '+0%',
      color: 'text-secondary',
    },
    {
      icon: Clock,
      label: 'Watch Time',
      value: '0h',
      change: '+0%',
      color: 'text-accent',
    },
    {
      icon: DollarSign,
      label: 'Revenue',
      value: '$0',
      change: '+0%',
      color: 'text-primary',
    },
  ];

  const recentContent = [
    {
      title: 'No content yet',
      views: 0,
      duration: '0:00',
      date: 'N/A',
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
            <h1 className="text-xl font-bold text-white">RandomChat Creator</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button onClick={() => navigate('/dashboard')} variant="ghost" className="text-white/80">
              Dashboard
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
                Creator Dashboard
              </h2>
              <p className="text-white/60">Manage your content and track your performance</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="px-4 py-2">
                <Crown className="w-4 h-4 mr-2" />
                Creator
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="glass-dark border-white/10">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl ${stat.color} bg-current/10 flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {stat.change}
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Analytics Chart */}
          <Card className="glass-dark border-white/10 lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Analytics Overview
              </CardTitle>
              <CardDescription className="text-white/60">
                Your performance over the last 30 days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-white/40">
                <div className="text-center">
                  <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>No analytics data yet</p>
                  <p className="text-sm mt-2">Start creating content to see your analytics</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Quick Actions</CardTitle>
              <CardDescription className="text-white/60">
                Manage your creator account
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                onClick={() => navigate('/chat')}
                className="w-full justify-start"
                variant="outline"
              >
                <Video className="w-4 h-4 mr-2" />
                Start Live Stream
              </Button>
              <Button
                onClick={() => navigate('/settings')}
                className="w-full justify-start"
                variant="outline"
              >
                <Settings className="w-4 h-4 mr-2" />
                Creator Settings
              </Button>
              <Button
                onClick={() => navigate('/pricing')}
                className="w-full justify-start"
                variant="outline"
              >
                <Crown className="w-4 h-4 mr-2" />
                Upgrade Plan
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Content */}
        <Card className="glass-dark border-white/10 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Recent Content
            </CardTitle>
            <CardDescription className="text-white/60">
              Your latest uploads and streams
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-white/40">
              <Video className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No content yet</p>
              <p className="text-sm mt-2">Start creating to see your content here</p>
              <Button
                onClick={() => navigate('/chat')}
                className="mt-4"
                variant="outline"
              >
                Create Content
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Creator Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <CardTitle className="text-white text-lg">Grow Your Audience</CardTitle>
              <CardDescription className="text-white/60">
                Engage with your viewers regularly and create consistent content
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <CardTitle className="text-white text-lg">Quality Content</CardTitle>
              <CardDescription className="text-white/60">
                Focus on creating high-quality, engaging content that resonates
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="glass-dark border-white/10">
            <CardHeader>
              <CardTitle className="text-white text-lg">Analyze Performance</CardTitle>
              <CardDescription className="text-white/60">
                Use analytics to understand what works and optimize your strategy
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CreatorDashboardPage;
