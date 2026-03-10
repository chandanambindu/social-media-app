import { Request, Response } from 'express';
import User from '../models/User';

interface CreateUserRequest extends Request {
  body: {
    clerkId: string;
    email: string;
    firstName: string;
    lastName?: string;
  };
}

interface UpdateUserRequest extends Request {
  body: {
    username?: string;
    bio?: string;
    profileImage?: string;
    coverImage?: string;
  };
  params: {
    userId: string;
  };
}

interface FollowRequest extends Request {
  body: {
    followerId: string;
  };
  params: {
    userId: string;
  };
}

// Create or update user from Clerk
export const createOrUpdateUser = async (req: CreateUserRequest, res: Response): Promise<void> => {
  try {
    const { clerkId, email, firstName, lastName } = req.body;

    let user = await User.findOne({ clerkId });

    if (user) {
      // Update existing user
      user.email = email;
      user.firstName = firstName;
      user.lastName = lastName;
      user = await user.save();
      res.status(200).json({ success: true, user });
    } else {
      // Create new user
      user = await User.create({
        clerkId,
        email,
        firstName,
        lastName,
        username: email.split('@')[0], // Default username from email
      });
      res.status(201).json({ success: true, user });
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in createOrUpdateUser:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Get user profile by ID
export const getUserProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId)
      .populate('followers.userId', 'firstName lastName profileImage username')
      .populate('following.userId', 'firstName lastName profileImage username');

    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in getUserProfile:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Get user profile by Clerk ID
export const getUserByClerkId = async (req: Request, res: Response): Promise<void> => {
  try {
    const { clerkId } = req.params;

    const user = await User.findOne({ clerkId })
      .populate('followers.userId', 'firstName lastName profileImage username')
      .populate('following.userId', 'firstName lastName profileImage username');

    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in getUserByClerkId:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Update user profile
export const updateUserProfile = async (req: UpdateUserRequest, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    const { username, bio, profileImage, coverImage } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      {
        username,
        bio,
        profileImage,
        coverImage,
        updatedAt: new Date(),
      },
      { new: true }
    );

    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in updateUserProfile:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Follow a user
export const followUser = async (req: FollowRequest, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    const { followerId } = req.body;

    const userToFollow = await User.findById(userId);
    const follower = await User.findById(followerId);

    if (!userToFollow || !follower) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    // Check if already following
    const alreadyFollowing = userToFollow.followers.some(
      (f: any) => f.userId.toString() === followerId
    );

    if (alreadyFollowing) {
      res.status(400).json({ success: false, message: 'Already following this user' });
      return;
    }

    // Add follower
    userToFollow.followers.push({ userId: follower._id });
    follower.following.push({ userId: userToFollow._id });

    await userToFollow.save();
    await follower.save();

    res.status(200).json({ success: true, message: 'User followed successfully' });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in followUser:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Unfollow a user
export const unfollowUser = async (req: FollowRequest, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    const { followerId } = req.body;

    const userToUnfollow = await User.findById(userId);
    const follower = await User.findById(followerId);

    if (!userToUnfollow || !follower) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    // Remove follower
    userToUnfollow.followers = userToUnfollow.followers.filter(
      (f: any) => f.userId.toString() !== followerId
    );
    follower.following = follower.following.filter(
      (f: any) => f.userId.toString() !== userId
    );

    await userToUnfollow.save();
    await follower.save();

    res.status(200).json({ success: true, message: 'User unfollowed successfully' });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in unfollowUser:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Get all users
export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await User.find().select('-followers -following');

    res.status(200).json({ success: true, users });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in getAllUsers:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Delete user
export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;

    const user = await User.findByIdAndDelete(userId);

    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    res.status(200).json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in deleteUser:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};
