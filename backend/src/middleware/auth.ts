import { ClerkExpressRequireAuth } from '@clerk/clerk-sdk-node';
import { Request, Response, NextFunction } from 'express';

interface AuthenticatedRequest extends Request {
  auth?: {
    userId: string;
    [key: string]: any;
  };
}

// Clerk authentication middleware
export const clerkAuthMiddleware = ClerkExpressRequireAuth({
  authorizedParties: [process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : process.env.CLIENT_URL || ''],
});

// Optional Clerk auth middleware (doesn't fail if no auth)
export const optionalClerkAuth = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    // This is a placeholder for optional auth
    // You can enhance this based on your needs
    next();
  } catch (error) {
    next();
  }
};

export default clerkAuthMiddleware;
