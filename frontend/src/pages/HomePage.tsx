import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Video,
  Users,
  Shield,
  Zap,
  Globe,
  Sparkles,
  ArrowRight,
  Check,
  Star,
  UserCircle,
} from 'lucide-react';
import MatchingPreferences from '@/components/matching/MatchingPreferences';
import { useMatching } from '@/contexts/MatchingContext';
import LanguageSwitcher from '@/components/common/LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';

const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { preferences, setPreferences } = useMatching();
  const { profile } = useAuth();
  const [showPreferencesDialog, setShowPreferencesDialog] = useState(false);

  const features = [
    {
      icon: Video,
      title: 'Instant Video Chat',
      description: 'Connect with people worldwide through high-quality video calls',
    },
    {
      icon: Users,
      title: 'Smart Matching',
      description: 'Our algorithm prioritizes users with similar interests and language preferences',
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your conversations are private and secure with end-to-end encryption',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Instant connections with minimal latency using WebRTC technology',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Meet people from around the world who speak your language',
    },
    {
      icon: Sparkles,
      title: 'Modern Interface',
      description: 'Beautiful, intuitive design that works seamlessly on all devices',
    },
  ];

  // Currency detection (Simple implementation)
  const [currency, setCurrency] = useState({ code: 'USD', symbol: '$', rate: 1 });

  React.useEffect(() => {
    const detectCurrency = () => {
      try {
        const locale = navigator.language || 'en-US';
        if (locale.includes('IN')) {
          setCurrency({ code: 'INR', symbol: '₹', rate: 84 }); // Approx rate
        } else if (locale.includes('GB')) {
          setCurrency({ code: 'GBP', symbol: '£', rate: 0.79 });
        } else if (locale.includes('EU') || locale.includes('DE') || locale.includes('FR')) {
          setCurrency({ code: 'EUR', symbol: '€', rate: 0.93 });
        }
        // Add more as needed, default is USD
      } catch (e) {
        console.error(e);
      }
    };
    detectCurrency();
  }, []);

  const formatPrice = (basePriceUSD: number) => {
    if (basePriceUSD === 0) return currency.symbol + '0';
    const converted = basePriceUSD * currency.rate;
    // Format nicely (e.g. 9.99 * 84 = 839.16 -> 839, or 9.99 * 1 = 9.99)
    if (currency.code === 'INR') {
      return currency.symbol + Math.floor(converted);
    }
    return currency.symbol + converted.toFixed(2);
  };

  const pricingPlans = [
    {
      name: 'Free',
      price: formatPrice(0),
      period: 'forever',
      features: [
        '1-on-1 Video Calls',
        'Text Chat',
        'Basic Filters',
        'Standard Quality',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Premium',
      price: formatPrice(9.99),
      period: 'per month',
      features: [
        'Everything in Free',
        'Group Video Calls',
        'HD Quality',
        'Priority Matching',
        'No Ads',
        'Custom Themes',
      ],
      cta: 'Upgrade Now',
      popular: true,
    },
    {
      name: 'Creator',
      price: formatPrice(19.99),
      period: 'per month',
      features: [
        'Everything in Premium',
        'Creator Dashboard',
        'Analytics',
        'Custom Branding',
        'API Access',
        'Priority Support',
      ],
      cta: 'Start Creating',
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-white/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <Video className="text-primary-foreground w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-white">RandomChat</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-white/80 hover:text-white transition-colors">
              {t('nav.home', 'Features')}
            </a>
            <a href="#pricing" className="text-white/80 hover:text-white transition-colors">
              {t('nav.settings', 'Pricing')}
            </a>
            <a href="#about" className="text-white/80 hover:text-white transition-colors">
              {t('nav.about', 'About')}
            </a>
            <LanguageSwitcher />
            {profile ? (
              <Button
                onClick={() => navigate('/profile')}
                variant="ghost"
                className="text-white/80 hover:text-white hover:bg-white/10 gap-2 px-3"
              >
                {profile.avatar_url ? (
                  <img src={profile.avatar_url} alt="Avatar" className="w-5 h-5 rounded-full" />
                ) : (
                  <UserCircle className="w-5 h-5" />
                )}
                <span>{profile.nickname || 'Profile'}</span>
              </Button>
            ) : (
              null
            )}
          </nav>
          {profile ? (
            <Button
              onClick={() => navigate('/profile')}
              variant="ghost"
              size="sm"
              className="md:hidden text-white/80 hover:text-white hover:bg-white/10 gap-2"
            >
              {profile.avatar_url ? (
                <img src={profile.avatar_url} alt="Avatar" className="w-5 h-5 rounded-full" />
              ) : (
                <UserCircle className="w-5 h-5" />
              )}
            </Button>
          ) : (
            null
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 px-4 py-2 text-sm" variant="secondary">
            <Sparkles className="w-4 h-4 mr-2" />
            Connect Instantly, Chat Freely
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {t('app.welcome', 'Meet New People')}
            <br />
            <span className="gradient-text">{t('app.tagline', 'Around the World')}</span>
          </h2>
          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            {t('app.description', 'Experience instant video connections with people worldwide. No signup required, completely anonymous, and always free to start.')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => {
                if (profile) {
                  // Logged-in users go directly to chat
                  navigate('/chat', { state: { skipIntro: true } });
                } else {
                  // Guest users see preferences dialog first
                  setShowPreferencesDialog(true);
                }
              }}
              size="lg"
              className="text-lg px-8 py-6 shadow-xl"
            >
              {t('action.startChatting', 'Start Chatting Now')}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              onClick={() => navigate('/about')}
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6"
            >
              Learn More
            </Button>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-primary" />
              No Signup Required
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-primary" />
              100% Anonymous
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-primary" />
              Secure & Private
            </div>
          </div>
        </div>
      </section>

      {/* Premium Feature Banner */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <Card className="relative overflow-hidden border-2 border-yellow-500/50 bg-gradient-to-br from-yellow-500/10 via-yellow-600/5 to-transparent backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-600/20 rounded-full blur-3xl" />
            <CardContent className="relative p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow-2xl ring-4 ring-yellow-500/30">
                    <Star className="w-12 h-12 text-white" />
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <Badge className="mb-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white border-0 px-3 py-1">
                    {t('features.premium', 'NEW PREMIUM FEATURE')}
                  </Badge>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    {t('features.genderFilter', 'Gender Filter Now Available!')} 🔥
                  </h3>
                  <p className="text-white/80 text-lg mb-6">
                    Match with your preferred gender - Male or Female. Get unlimited matches, ad-free experience, and priority matching with Premium.
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                    <Button
                      onClick={() => navigate('/pricing')}
                      className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-bold px-6 py-6 rounded-xl shadow-xl"
                    >
                      <Star className="w-5 h-5 mr-2" />
                      {t('features.upgrade', 'Upgrade to Premium')}
                    </Button>
                    <Button
                      onClick={() => navigate('/chat', { state: { skipIntro: profile ? true : false } })}
                      variant="outline"
                      className="border-2 border-yellow-500/50 hover:bg-yellow-500/10 font-semibold px-6 py-6 rounded-xl"
                    >
                      Try Free Version
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t('features.whyChoose', 'Why Choose RandomChat?')}
            </h3>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              {t('features.whyChooseDesc', 'Powerful features designed to give you the best video chatting experience')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
                  <p className="text-white/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-black/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t('pricing.title', 'Choose Your Plan')}
            </h3>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              {t('pricing.subtitle', 'Start for free, upgrade when you need more features')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-3xl bg-white/5 backdrop-blur-sm transition-all duration-300 hover:scale-105 ${plan.popular ? 'ring-2 ring-primary shadow-2xl shadow-primary/20' : ''
                  }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white shadow-lg">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h4 className="text-2xl font-bold text-white mb-4">{plan.name}</h4>
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-white">{plan.price}</span>
                  </div>
                  <span className="text-white/60">/ {plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3 text-white/80">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => navigate('/pricing')}
                  className="w-full py-6 text-lg"
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="relative p-12 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 backdrop-blur-sm overflow-hidden">
            <div className="absolute inset-0 bg-white/5" />
            <div className="relative">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {t('action.readyToStart', 'Ready to Start Chatting?')}
              </h3>
              <p className="text-lg text-white/70 mb-8">
                {t('action.joinUsers', 'Join thousands of users connecting every day. No credit card required.')}
              </p>
              <Button
                onClick={() => navigate('/profile')}
                size="lg"
                className="text-lg px-8 py-6 shadow-xl"
              >
                {t('action.getStartedFree', 'Get Started Free')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Video className="text-primary-foreground w-5 h-5" />
                </div>
                <span className="font-bold text-white">{t('app.title', 'RandomChat')}</span>
              </div>
              <p className="text-white/60 text-sm">
                {t('app.footerDesc', 'Connect with people worldwide through instant video chat.')}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">{t('footer.product', 'Product')}</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    {t('nav.home', 'Features')}
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    {t('nav.settings', 'Pricing')}
                  </a>
                </li>
                <li>
                  <a href="/about" className="hover:text-white transition-colors">
                    {t('nav.profile', 'About')}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">{t('footer.support', 'Support')}</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t('footer.helpCenter', 'Help Center')}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t('footer.safetyTips', 'Safety Tips')}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t('footer.contactUs', 'Contact Us')}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">{t('footer.legal', 'Legal')}</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t('footer.privacyPolicy', 'Privacy Policy')}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t('footer.termsOfService', 'Terms of Service')}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t('footer.cookiePolicy', 'Cookie Policy')}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-white/60 text-sm">
            <p>© 2026 RandomChat. {t('footer.allRightsReserved', 'All rights reserved.')}</p>
          </div>
        </div>
      </footer>

      {/* Matching Preferences Dialog */}
      <Dialog open={showPreferencesDialog} onOpenChange={setShowPreferencesDialog}>
        <DialogContent className="sm:max-w-2xl glass-dark border-primary/30 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              Set Your Preferences
            </DialogTitle>
            <DialogDescription className="text-base">
              Help us find the perfect match for you based on your interests and language
            </DialogDescription>
          </DialogHeader>
          <MatchingPreferences
            initialInterests={preferences.interests}
            initialLanguage={preferences.language}
            onPreferencesSet={(interests, language) => {
              setPreferences({ interests, language });
              setShowPreferencesDialog(false);
              navigate('/chat', { state: { skipIntro: profile ? true : false } });
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default HomePage;
