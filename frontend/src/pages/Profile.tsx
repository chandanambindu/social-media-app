import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { UserProfile } from '@/components/UserProfile';
import { PostCard } from '@/components/PostCard';
import { IPost, IUser } from '@/types';
import api from '@/services/api';

export const Profile: React.FC = () => {
  const { user } = useUser();
  const [currentUser, setCurrentUser] = useState<IUser | null>(null);
  const [userPosts, setUserPosts] = useState<IPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    if (!user) return;

    setLoading(true);
    try {
      // Get or create user
      const userResponse = await api.createOrUpdateUser({
        clerkId: user.id,
        email: user.primaryEmailAddress?.emailAddress || '',
        username: user.username || user.firstName || 'user',
        displayName: user.fullName || 'User',
        profilePicture: user.imageUrl,
      });

      if (userResponse.data) {
        setCurrentUser(userResponse.data);

        // Fetch user's posts
        const postsResponse = await api.getUserPosts(userResponse.data._id, 1, 10);
        if (postsResponse.data) {
          setUserPosts(postsResponse.data);
        }
      }
    } catch (error) {
      console.error('Failed to fetch profile data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUserUpdated = (updatedUser: IUser) => {
    setCurrentUser(updatedUser);
  };

  const handlePostDeleted = (postId: string) => {
    setUserPosts(userPosts.filter((p) => p._id !== postId));
  };

  const handlePostUpdated = (updatedPost: IPost) => {
    setUserPosts(userPosts.map((p) => (p._id === updatedPost._id ? updatedPost : p)));
  };

  if (loading || !currentUser) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <UserProfile
        userId={currentUser._id}
        currentUser={currentUser}
        onUserUpdated={handleUserUpdated}
      />

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-6">My Posts</h2>

        {userPosts.length > 0 ? (
          <div className="space-y-4">
            {userPosts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                currentUser={currentUser}
                onPostUpdated={handlePostUpdated}
                onPostDeleted={handlePostDeleted}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No posts yet. Create your first post!
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
