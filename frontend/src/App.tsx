import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ClerkProvider, SignedIn, SignedOut, useAuth } from '@clerk/clerk-react';
import { Navbar } from '@/components/Navbar';
import Landing from '@/pages/Landing';
import Feed from '@/pages/Feed';
import Profile from '@/pages/Profile';
import Explore from '@/pages/Explore';
import api from '@/services/api';
import '@/index.css';

const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!CLERK_PUBLISHABLE_KEY) {
  throw new Error('Missing Clerk Publishable Key');
}

// Component to sync Clerk token with API client
const TokenSyncer: React.FC = () => {
  const { getToken } = useAuth();

  useEffect(() => {
    const syncToken = async () => {
      try {
        const token = await getToken();
        api.setClerkToken(token);
      } catch (error) {
        console.error('Error syncing Clerk token:', error);
      }
    };

    syncToken();
    const interval = setInterval(syncToken, 60000); // Sync every minute

    return () => clearInterval(interval);
  }, [getToken]);

  return null;
};

function AppContent() {
  return (
    <div className="min-h-screen bg-gray-50">
      <TokenSyncer />

      <SignedOut>
        <Landing />
      </SignedOut>

      <SignedIn>
        <Navbar />
        <Routes>
          <Route path="/feed" element={<Feed />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/" element={<Navigate to="/feed" replace />} />
        </Routes>
      </SignedIn>
    </div>
  );
}

function App() {
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <Router>
        <AppContent />
      </Router>
    </ClerkProvider>
  );
}

export default App;
