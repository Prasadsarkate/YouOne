import HomePage from './pages/HomePage';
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
import JoinCreatorPage from './pages/JoinCreatorPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminCreatorApplicationsPage from './pages/admin/AdminCreatorApplicationsPage';
import AdminSubscriptionsPage from './pages/admin/AdminSubscriptionsPage';
import AdminSetupPage from './pages/AdminSetupPage';
import AdminRoute from './components/auth/AdminRoute';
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
    element: <HomePage />,
  },
  {
    name: 'Chat',
    path: '/chat',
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
    name: 'Join Creator',
    path: '/join-creator',
    element: <JoinCreatorPage />,
    visible: false,
  },
  {
    name: 'Creator Dashboard',
    path: '/creator',
    element: <CreatorDashboardPage />,
    visible: false,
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
  // Admin Routes (Protected)
  {
    name: 'Admin Dashboard',
    path: '/admin',
    element: <AdminRoute><AdminDashboardPage /></AdminRoute>,
    visible: false,
  },
  {
    name: 'Admin Users',
    path: '/admin/users',
    element: <AdminRoute><AdminUsersPage /></AdminRoute>,
    visible: false,
  },
  {
    name: 'Admin Creator Applications',
    path: '/admin/creator-applications',
    element: <AdminRoute><AdminCreatorApplicationsPage /></AdminRoute>,
    visible: false,
  },
  {
    name: 'Admin Subscriptions',
    path: '/admin/subscriptions',
    element: <AdminRoute><AdminSubscriptionsPage /></AdminRoute>,
    visible: false,
  },
];

export default routes;
