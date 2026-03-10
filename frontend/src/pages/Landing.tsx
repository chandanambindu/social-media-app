import { SignIn } from '@clerk/clerk-react';

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-white mb-4">📱 MediaHub</h1>
        <p className="text-xl text-white/90">Share your moments, connect with friends</p>
      </div>

      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <SignIn redirectUrl="/feed" />
        </div>
      </div>

      <div className="mt-8 text-white text-center text-sm">
        <p>Powered by Clerk Authentication</p>
      </div>
    </div>
  );
};

export default Landing;
