import LandingPage from './pages/LandingPage';
import ProfilePage from './pages/ProfilePage';
import ChatPage from './pages/ChatPage';
import DashboardPage from './pages/DashboardPage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import SettingsPage from './pages/SettingsPage';
import CreatorDashboardPage from './pages/CreatorDashboardPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import SafetyGuidelinesPage from './pages/SafetyGuidelinesPage';
import LoginPage from './pages/LoginPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <ChatPage />,
  },
  {
    name: 'Login',
    path: '/login',
    element: <LoginPage />,
    visible: false,
  },
  {
    name: 'Profile',
    path: '/profile',
    element: <ProfilePage />,
    visible: false,
  },
  {
    name: 'Landing',
    path: '/landing',
    element: <LandingPage />,
    visible: false,
  },
  {
    name: 'Dashboard',
    path: '/dashboard',
    element: <DashboardPage />,
  },
  {
    name: 'Pricing',
    path: '/pricing',
    element: <PricingPage />,
  },
  {
    name: 'About',
    path: '/about',
    element: <AboutPage />,
  },
  {
    name: 'Settings',
    path: '/settings',
    element: <SettingsPage />,
    visible: false,
  },
  {
    name: 'Creator',
    path: '/creator',
    element: <CreatorDashboardPage />,
  },
  {
    name: 'Privacy Policy',
    path: '/privacy-policy',
    element: <PrivacyPolicyPage />,
    visible: false,
  },
  {
    name: 'Terms of Service',
    path: '/terms-of-service',
    element: <TermsOfServicePage />,
    visible: false,
  },
  {
    name: 'Safety Guidelines',
    path: '/safety-guidelines',
    element: <SafetyGuidelinesPage />,
    visible: false,
  },
];

export default routes;
