import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Video, Check, Crown, Star, Zap, ArrowRight, Heart } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const PricingPage: React.FC = () => {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const { toast } = useToast();

  const handleUpgrade = (planName: string) => {
    if (!profile) {
      toast({
        title: "Login Required",
        description: "Please login to upgrade your account",
        variant: "destructive",
      });
      navigate('/login');
      return;
    }

    toast({
      title: "Coming Soon! 🚀",
      description: `${planName} upgrade will be available soon. Stay tuned!`,
    });
  };

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started',
      features: [
        '1-on-1 Video Calls',
        'Text Chat',
        'Match with Everyone',
        'Standard Quality (480p)',
        'Community Support',
      ],
      cta: 'Get Started',
      popular: false,
      variant: 'outline' as const,
    },
    {
      name: 'Premium',
      price: '$9.99',
      period: 'per month',
      description: 'Most popular for regular users',
      features: [
        'Everything in Free',
        '🔥 Gender Filter (Male/Female)',
        'Unlimited Matches',
        'HD Quality (1080p)',
        'Priority Matching',
        'No Advertisements',
        'Custom Themes',
        'Advanced Filters',
        'Priority Support',
      ],
      cta: 'Upgrade to Premium',
      popular: true,
      variant: 'default' as const,
    },
    {
      name: 'Creator',
      price: '$19.99',
      period: 'per month',
      description: 'For content creators and professionals',
      features: [
        'Everything in Premium',
        'Creator Dashboard',
        'Advanced Analytics',
        'Custom Branding',
        'API Access',
        'Unlimited Group Calls',
        'Recording Features',
        'Dedicated Support',
        'Early Access to Features',
      ],
      cta: 'Become a Creator',
      popular: false,
      variant: 'secondary' as const,
    },
  ];

  const faqs = [
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes, you can cancel your subscription at any time. No questions asked.',
    },
    {
      question: 'Is there a free trial?',
      answer: 'The Free plan is available forever. You can upgrade to Premium or Creator anytime.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and other popular payment methods.',
    },
    {
      question: 'Can I switch plans later?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time from your dashboard.',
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
            {profile && (
              <Button onClick={() => navigate('/dashboard')} variant="default">
                Dashboard
              </Button>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16 max-w-7xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4 px-4 py-2" variant="secondary">
            <Crown className="w-4 h-4 mr-2" />
            Pricing Plans
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Choose Your Perfect Plan
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Start for free, upgrade when you need more. All plans include our core features.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`glass-dark border-white/10 relative ${
                plan.popular ? 'border-primary shadow-2xl scale-105 md:scale-110' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="px-4 py-1 bg-primary text-primary-foreground shadow-lg">
                    <Star className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              <CardHeader className="pb-8">
                <CardTitle className="text-white text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-white/60 mb-4">
                  {plan.description}
                </CardDescription>
                <div className="mt-4">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-white/60 ml-2">/ {plan.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3 text-white/80">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => {
                    if (plan.name === 'Free') {
                      navigate('/chat');
                    } else {
                      handleUpgrade(plan.name);
                    }
                  }}
                  className="w-full py-6 text-lg"
                  variant={plan.variant}
                  size="lg"
                >
                  {plan.cta}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Comparison */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-8">
            Why Upgrade to Premium?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="glass-dark border-white/10">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-white">Lightning Fast</CardTitle>
                <CardDescription className="text-white/60">
                  Priority servers ensure the best connection quality and minimal latency
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="glass-dark border-white/10">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                  <Crown className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-white">Premium Features</CardTitle>
                <CardDescription className="text-white/60">
                  Access exclusive features like HD video, group calls, and custom themes
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="glass-dark border-white/10">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-white">Priority Support</CardTitle>
                <CardDescription className="text-white/60">
                  Get help faster with dedicated support team available 24/7
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-white text-center mb-8">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="glass-dark border-white/10">
                <CardHeader>
                  <CardTitle className="text-white text-lg">{faq.question}</CardTitle>
                  <CardDescription className="text-white/70 text-base">
                    {faq.answer}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="glass-dark border-white/10 max-w-2xl mx-auto">
            <CardContent className="p-12">
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-lg text-white/70 mb-8">
                Join thousands of users connecting every day
              </p>
              <Button
                onClick={() => navigate('/chat')}
                size="lg"
                className="text-lg px-8 py-6"
              >
                {profile ? 'Go to Chat' : 'Start Free'}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
