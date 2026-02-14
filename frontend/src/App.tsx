import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import IntersectObserver from '@/components/common/IntersectObserver';
import { UserProvider } from '@/contexts/UserContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { MatchingProvider } from '@/contexts/MatchingContext';
import { SessionTimerProvider } from '@/contexts/SessionTimerContext';
import { RouteGuard } from '@/components/common/RouteGuard';

import routes from './routes';

import { Toaster } from '@/components/ui/toaster';

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <SessionTimerProvider>
          <MatchingProvider>
            <UserProvider>
              <RouteGuard>
                <IntersectObserver />
                <div className="flex flex-col min-h-screen">
                  <main className="flex-grow">
                    <Routes>
                    {routes.map((route, index) => (
                      <Route
                        key={index}
                        path={route.path}
                        element={route.element}
                      />
                    ))}
                    <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </main>
                </div>
                <Toaster />
              </RouteGuard>
            </UserProvider>
          </MatchingProvider>
        </SessionTimerProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
