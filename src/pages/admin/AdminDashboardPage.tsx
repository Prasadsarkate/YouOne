import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  DollarSign, 
  Crown, 
  FileText,
  TrendingUp,
  ArrowRight,
  Shield
} from 'lucide-react';
import { getAdminDashboardStats } from '@/db/admin-api';
import { useToast } from '@/hooks/use-toast';

const AdminDashboardPage: React.FC = () => {
  const { toast } = useToast();
  const [stats, setStats] = useState({
    totalUsers: 0,
    premiumMembers: 0,
    totalRevenue: 0,
    pendingApplications: 0,
    platformEarnings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const data = await getAdminDashboardStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
      toast({
        title: 'Error',
        description: 'Failed to load dashboard statistics',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      link: '/admin/users',
    },
    {
      title: 'Premium Members',
      value: stats.premiumMembers,
      icon: Crown,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      link: '/admin/premium',
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      link: '/admin/transactions',
    },
    {
      title: 'Pending Applications',
      value: stats.pendingApplications,
      icon: FileText,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      link: '/admin/creator-applications',
      badge: stats.pendingApplications > 0,
    },
    {
      title: 'Platform Earnings',
      value: `$${stats.platformEarnings.toFixed(2)}`,
      icon: TrendingUp,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      description: '10% commission from subscriptions',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">Command Center</p>
              </div>
            </div>
            <Link to="/">
              <Button variant="outline">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    {stat.badge && (
                      <Badge variant="destructive" className="animate-pulse">
                        New
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-sm font-medium text-muted-foreground mt-4">
                    {stat.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-3xl font-bold">
                        {loading ? '...' : stat.value}
                      </p>
                      {stat.description && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {stat.description}
                        </p>
                      )}
                    </div>
                    {stat.link && (
                      <Link to={stat.link}>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          View
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage your platform efficiently</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link to="/admin/users">
                <Button variant="outline" className="w-full justify-start gap-2 h-auto py-4">
                  <Users className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-semibold">User Management</div>
                    <div className="text-xs text-muted-foreground">View and manage users</div>
                  </div>
                </Button>
              </Link>
              
              <Link to="/admin/creator-applications">
                <Button variant="outline" className="w-full justify-start gap-2 h-auto py-4">
                  <FileText className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-semibold">Creator Applications</div>
                    <div className="text-xs text-muted-foreground">Review pending requests</div>
                  </div>
                </Button>
              </Link>
              
              <Link to="/admin/premium">
                <Button variant="outline" className="w-full justify-start gap-2 h-auto py-4">
                  <Crown className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-semibold">Premium Management</div>
                    <div className="text-xs text-muted-foreground">Manage subscriptions</div>
                  </div>
                </Button>
              </Link>
              
              <Link to="/admin/payouts">
                <Button variant="outline" className="w-full justify-start gap-2 h-auto py-4">
                  <DollarSign className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-semibold">Payout Requests</div>
                    <div className="text-xs text-muted-foreground">Process withdrawals</div>
                  </div>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AdminDashboardPage;
