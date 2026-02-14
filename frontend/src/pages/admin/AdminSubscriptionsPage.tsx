import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Shield, ArrowLeft, DollarSign } from 'lucide-react';
import api from '@/lib/api-client';
import { useToast } from '@/hooks/use-toast';

interface Subscription {
    id: number;
    subscriber_name: string;
    creator_name: string;
    amount: string;
    platform_fee: string;
    creator_earnings: string;
    status: string;
    start_date: string;
    end_date: string;
}

const AdminSubscriptionsPage: React.FC = () => {
    const { toast } = useToast();
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSubscriptions();
    }, []);

    const loadSubscriptions = async () => {
        try {
            setLoading(true);
            const response = await api.get('/admin/subscriptions.php');
            setSubscriptions(response.data);
        } catch (error) {
            console.error('Error loading subscriptions:', error);
            toast({
                title: 'Error',
                description: 'Failed to load subscriptions',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
            {/* Header */}
            <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Link to="/admin">
                                <Button variant="ghost" size="icon">
                                    <ArrowLeft className="w-5 h-5" />
                                </Button>
                            </Link>
                            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                                <Shield className="w-6 h-6 text-primary-foreground" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold gradient-text">Subscriptions</h1>
                                <p className="text-sm text-muted-foreground">Monitor platform revenue and subscriptions</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Active Subscriptions</CardTitle>
                        <CardDescription>Total: {subscriptions.length} active subscriptions</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Subscriber</TableHead>
                                        <TableHead>Creator</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Platform Fee (20%)</TableHead>
                                        <TableHead>Earnings (80%)</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Expires</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {loading ? (
                                        <TableRow>
                                            <TableCell colSpan={7} className="text-center py-8">
                                                Loading...
                                            </TableCell>
                                        </TableRow>
                                    ) : subscriptions.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                                                No subscriptions found
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        subscriptions.map((sub) => (
                                            <TableRow key={sub.id}>
                                                <TableCell className="font-medium">{sub.subscriber_name}</TableCell>
                                                <TableCell>{sub.creator_name}</TableCell>
                                                <TableCell className="text-green-500 font-bold">${sub.amount}</TableCell>
                                                <TableCell>${sub.platform_fee}</TableCell>
                                                <TableCell>${sub.creator_earnings}</TableCell>
                                                <TableCell>
                                                    <Badge variant={sub.status === 'active' ? 'default' : 'secondary'}>
                                                        {sub.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">
                                                    {new Date(sub.end_date).toLocaleDateString()}
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
};

export default AdminSubscriptionsPage;
