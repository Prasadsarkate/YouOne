import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  IndianRupee,
  TrendingUp,
  Users,
  Wallet,
  Calendar,
  Download,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import {
  getCreatorByUserId,
  getCreatorSubscribers,
  getCreatorTransactions,
  getCreatorEarnings,
  getCreatorPayoutRequests,
  createPayoutRequest,
} from '@/db/creator-api';
import { useToast } from '@/hooks/use-toast';
import type {
  CreatorProfile,
  CreatorSubscription,
  CreatorTransaction,
  CreatorPayoutRequest,
} from '@/types';

/**
 * Creator Dashboard Component
 * 
 * Shows creator earnings, subscribers, transactions, and payout requests
 * Displays 10% platform commission and 90% creator earnings
 * 
 * NOTE: This feature is currently DISABLED via feature flags
 */
const CreatorDashboard: React.FC = () => {
  const { profile } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [creatorProfile, setCreatorProfile] = useState<CreatorProfile | null>(null);
  const [subscribers, setSubscribers] = useState<CreatorSubscription[]>([]);
  const [transactions, setTransactions] = useState<CreatorTransaction[]>([]);
  const [payoutRequests, setPayoutRequests] = useState<CreatorPayoutRequest[]>([]);
  const [earnings, setEarnings] = useState({ total: 0, pending: 0, paid: 0 });
  const [showEarnings, setShowEarnings] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [profile?.id]);

  const loadDashboardData = async () => {
    if (!profile?.id) return;

    setLoading(true);
    try {
      const [creatorData, subscribersData, transactionsData, earningsData, payoutsData] =
        await Promise.all([
          getCreatorByUserId(profile.id),
          getCreatorByUserId(profile.id).then((creator) =>
            creator ? getCreatorSubscribers(creator.id) : []
          ),
          getCreatorByUserId(profile.id).then((creator) =>
            creator ? getCreatorTransactions(creator.id) : []
          ),
          getCreatorByUserId(profile.id).then((creator) =>
            creator ? getCreatorEarnings(creator.id) : { total: 0, pending: 0, paid: 0 }
          ),
          getCreatorByUserId(profile.id).then((creator) =>
            creator ? getCreatorPayoutRequests(creator.id) : []
          ),
        ]);

      setCreatorProfile(creatorData);
      setSubscribers(subscribersData);
      setTransactions(transactionsData);
      setEarnings(earningsData);
      setPayoutRequests(payoutsData);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      toast({
        title: "❌ Error",
        description: "Failed to load dashboard data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRequestPayout = async () => {
    if (!creatorProfile || earnings.pending < 500) {
      toast({
        title: "⚠️ Minimum Payout",
        description: "Minimum payout amount is ₹500",
        variant: "destructive",
      });
      return;
    }

    try {
      await createPayoutRequest(creatorProfile.id, earnings.pending);
      toast({
        title: "✅ Payout Requested",
        description: "Your payout request has been submitted for processing",
      });
      loadDashboardData();
    } catch (error) {
      console.error('Payout request error:', error);
      toast({
        title: "❌ Error",
        description: "Failed to create payout request",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return showEarnings ? `₹${amount.toLocaleString('en-IN')}` : '₹•••••';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!creatorProfile) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Creator Dashboard</CardTitle>
          <CardDescription>You don't have a creator profile yet</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              Total Earnings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(earnings.total)}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowEarnings(!showEarnings)}
                className="h-8 w-8 p-0"
              >
                {showEarnings ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">90% of subscriptions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Pending Payout
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency(earnings.pending)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Available to withdraw</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Active Subscribers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {creatorProfile.total_subscribers}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Current subscribers</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <IndianRupee className="w-4 h-4" />
              Subscription Price
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{creatorProfile.subscription_price_inr}</div>
            <p className="text-xs text-muted-foreground mt-1">Per month</p>
          </CardContent>
        </Card>
      </div>

      {/* Payout Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Earnings & Payouts</CardTitle>
              <CardDescription>Request payouts and track your earnings</CardDescription>
            </div>
            <Button onClick={handleRequestPayout} disabled={earnings.pending < 500} className="gap-2">
              <Download className="w-4 h-4" />
              Request Payout
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="bg-muted/50 rounded-lg p-4 mb-4">
            <div className="text-sm text-muted-foreground mb-2">Payout Information</div>
            <ul className="text-sm space-y-1">
              <li>• Minimum payout: ₹500</li>
              <li>• Processing time: 3-5 business days</li>
              <li>• Platform commission: 10% (already deducted)</li>
              <li>• Your earnings: 90% of all subscriptions</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for detailed data */}
      <Tabs defaultValue="transactions" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="subscribers">Subscribers</TabsTrigger>
          <TabsTrigger value="payouts">Payout Requests</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>All your earnings transactions</CardDescription>
            </CardHeader>
            <CardContent>
              {transactions.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No transactions yet
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Commission</TableHead>
                      <TableHead>Your Earnings</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell>{formatDate(transaction.created_at)}</TableCell>
                        <TableCell className="capitalize">{transaction.transaction_type}</TableCell>
                        <TableCell>₹{transaction.amount_inr}</TableCell>
                        <TableCell className="text-orange-600">
                          ₹{transaction.platform_commission_inr}
                        </TableCell>
                        <TableCell className="text-green-600 font-semibold">
                          ₹{transaction.creator_earnings_inr}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              transaction.payment_status === 'completed'
                                ? 'default'
                                : transaction.payment_status === 'failed'
                                ? 'destructive'
                                : 'secondary'
                            }
                          >
                            {transaction.payment_status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscribers" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Subscribers</CardTitle>
              <CardDescription>Users subscribed to your content</CardDescription>
            </CardHeader>
            <CardContent>
              {subscribers.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No subscribers yet
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subscribed On</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Your Earnings</TableHead>
                      <TableHead>Expires On</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subscribers.map((sub) => (
                      <TableRow key={sub.id}>
                        <TableCell>{formatDate(sub.starts_at)}</TableCell>
                        <TableCell>₹{sub.subscription_price_inr}</TableCell>
                        <TableCell className="text-green-600 font-semibold">
                          ₹{sub.creator_earnings_inr}
                        </TableCell>
                        <TableCell>{formatDate(sub.expires_at)}</TableCell>
                        <TableCell>
                          <Badge variant={sub.status === 'active' ? 'default' : 'secondary'}>
                            {sub.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payouts" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Payout Requests</CardTitle>
              <CardDescription>Track your withdrawal requests</CardDescription>
            </CardHeader>
            <CardContent>
              {payoutRequests.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No payout requests yet
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Requested On</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Processed On</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payoutRequests.map((payout) => (
                      <TableRow key={payout.id}>
                        <TableCell>{formatDate(payout.requested_at)}</TableCell>
                        <TableCell className="font-semibold">₹{payout.amount_inr}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              payout.status === 'completed'
                                ? 'default'
                                : payout.status === 'rejected'
                                ? 'destructive'
                                : 'secondary'
                            }
                          >
                            {payout.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {payout.processed_at ? formatDate(payout.processed_at) : '-'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CreatorDashboard;
