import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth, UserButton } from '@clerk/clerk-react';

export const Navbar: React.FC = () => {
  const { isSignedIn } = useAuth();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary">
          📱 MediaHub
        </Link>

        <div className="flex gap-6 items-center">
          {isSignedIn && (
            <>
              <Link to="/feed" className="text-gray-700 hover:text-primary font-semibold">
                Feed
              </Link>
              <Link to="/explore" className="text-gray-700 hover:text-primary font-semibold">
                Explore
              </Link>
              <Link to="/profile" className="text-gray-700 hover:text-primary font-semibold">
                Profile
              </Link>
              <UserButton />
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
