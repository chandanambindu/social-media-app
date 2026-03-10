import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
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
const TokenSyncer = () => {
    const { getToken } = useAuth();
    useEffect(() => {
        const syncToken = async () => {
            try {
                const token = await getToken();
                api.setClerkToken(token);
            }
            catch (error) {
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
    return (_jsxs("div", { className: "min-h-screen bg-gray-50", children: [_jsx(TokenSyncer, {}), _jsx(SignedOut, { children: _jsx(Landing, {}) }), _jsxs(SignedIn, { children: [_jsx(Navbar, {}), _jsxs(Routes, { children: [_jsx(Route, { path: "/feed", element: _jsx(Feed, {}) }), _jsx(Route, { path: "/profile", element: _jsx(Profile, {}) }), _jsx(Route, { path: "/explore", element: _jsx(Explore, {}) }), _jsx(Route, { path: "/", element: _jsx(Navigate, { to: "/feed", replace: true }) })] })] })] }));
}
function App() {
    return (_jsx(ClerkProvider, { publishableKey: CLERK_PUBLISHABLE_KEY, children: _jsx(Router, { children: _jsx(AppContent, {}) }) }));
}
export default App;
